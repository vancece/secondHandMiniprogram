/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-24 16:17:04
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-25 11:04:53
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

const db = cloud.database()
const MAX_LIMIT = 100
const _ = db.command
// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

if(event.status==1)//搜索出售的商品
{
    // 先取出集合记录总数
    const countResult = await db.collection('goods')
    .where(_.or([{
      title: db.RegExp({
      regexp: event.search,
      options: 'i',
      })
    },
    {
      describe: db.RegExp({
      regexp: event.search,
      options: 'i',
      })
    },
    {
      sort: db.RegExp({
      regexp: event.search,
      options: 'i',
      })
    },
    ]).and([{status:1}])).count()
    const total = countResult.total
    if(total==0) return {}
    // 计算需分几次取
    const batchTimes = Math.ceil(total / 100)
    // 承载所有读操作的 promise 的数组
    const tasks = []
    for (let i = 0; i < batchTimes; i++) {
      const promise = db.collection('goods').where(_.or([{
        title: db.RegExp({
        regexp: event.search,
        options: 'i',
        })
    },
    {
        describe: db.RegExp({
        regexp: event.search,
        options: 'i',
        })
    },
    {
        sort: db.RegExp({
        regexp: event.search,
        options: 'i',
        })
    },
    ]).and([{status:1}])).skip(i * MAX_LIMIT).limit(MAX_LIMIT).get()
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
else if(event.status==2)//搜索租赁的商品
{
      // 先取出集合记录总数
      const countResult = await db.collection('hire-goods').where(_.or([{
        title: db.RegExp({
        regexp: event.search,
        options: 'i',
        })
      },
      {
        describe: db.RegExp({
        regexp: event.search,
        options: 'i',
        })
      },
      {
        sort: db.RegExp({
        regexp: event.search,
        options: 'i',
        })
      },
      ]).and([{status:1}])).count()
      const total = countResult.total
      if(total==0) return {}
      // 计算需分几次取
      const batchTimes = Math.ceil(total / 100)
      // 承载所有读操作的 promise 的数组
      const tasks = []
      for (let i = 0; i < batchTimes; i++) {
        const promise = db.collection('hire-goods').where(_.or([{
          title: db.RegExp({
          regexp: event.search,
          options: 'i',
          })
      },
      {
          describe: db.RegExp({
          regexp: event.search,
          options: 'i',
          })
      },
      {
          sort: db.RegExp({
          regexp: event.search,
          options: 'i',
          })
      },
      ]).and([{status:1}])).skip(i * MAX_LIMIT).limit(MAX_LIMIT).get()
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