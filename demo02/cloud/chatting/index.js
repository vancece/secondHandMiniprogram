/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-20 12:39:15
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-20 12:50:04
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database();
const _ = db.command;

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  if(event.status==1)//修改已读
  {
    return await db.collection('chat')
    .where({
      _id:event._id
    })
    .update({
      data:{
      'isRead': true
      }
      })
  }

  if(event.status==2)
  {
    return await db.collection('chat').where({
      receiver: event._id,
      isRead: false
    })
    .orderBy('time', 'asc')
    .get()
  }

  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}