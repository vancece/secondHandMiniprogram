/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-10-22 14:11:07
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-22 14:17:56
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database()
const MAX_LIMIT = 100

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  if(event.status==1)
  {
    return await db.collection('chat').where({
      receiver: wxContext.OPENID
    })
    .update({
      data: {
        isRead: true
      },
    })
  
  }

  if(event.status==2)
  {
    const countResult = await db.collection('chat').where({
      receiver: wxContext.OPENID
    }).count()
    const total = countResult.total
    // 计算需分几次取
    const batchTimes = Math.ceil(total / 100)
    // 承载所有读操作的 promise 的数组
    const tasks = []
    for (let i = 0; i < batchTimes; i++) {
      const promise = db.collection('chat')
      .where({
        receiver: wxContext.OPENID,
        isRead:false,
      })
      .skip(i * MAX_LIMIT)
      .limit(MAX_LIMIT)
      .get()
      tasks.push(promise)
    }
    // 等待所有
    return (await Promise.all(tasks)).reduce((acc, cur) => {
      return {
        data: acc.data.concat(cur.data),
        errMsg: acc.errMsg,
      }
    })
  }
 
  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}