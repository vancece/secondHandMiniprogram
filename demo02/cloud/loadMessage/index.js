/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-10-22 14:11:07
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-27 12:21:03
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database()
const MAX_LIMIT = 100

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  //设置为已读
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

  //获取未读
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


  //发送消息推送
  if(event.status == 3)
  {
      const result = await cloud.openapi.subscribeMessage.send({
      touser: event.toUser,
      page: '/pages/home/index',//要跳转的页面
      lang: 'zh_CN',
      data: {
        thing1: {
          value: event.goodsTitle
        },
       thing2: {
          value: event.thing2
       },
        thing3: {
          value: event.thing3
        },
        time4: {
          value: event.time4
        },
        thing5: {
          value: event.thing5
        }
      },
      templateId: 'bcn9jneoNPscPzjcHIqWtOY3Su0sqOfoekYBUg8Y-mo',
      miniprogramState: 'trial'
    })
  return result
  }
 
  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}
