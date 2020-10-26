/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-15 13:40:21
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-21 19:52:03
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {

  //获取时间
  const n = Date.now() + 8 * 3600000;
  const date = new Date(n);
  // const Y = date.getFullYear() + '年';
  // const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '月';
  // const D = date.getDate() < 10 ? '0' + date.getDate() : date.getDate() + '日';
  const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
  const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
  const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
  const Y = date.getFullYear() + '年';
  const M = (date.getMonth() + 1) + '月';
  const D = date.getDate() + '日';
  // const h = date.getHours() + ':';
  // const m = date.getMinutes() + ':';
  // const s = date.getSeconds();
  //console.log("当前时间", (Y + M + D + " " + h + m + s));
  event.message.time = Y + M + D + " " + h + m + s;

  const db = cloud.database();

   var tmp = await db.collection('user').where({
    openid:event.message.receiver
  }).get(
  )
  // console.log(tmp);


   await db.collection('chat').add({
    data: {
        sender: event.message.sender,
        senderName:event.message.senderName,
        senderImg:event.message.senderImg, 
        receiver:event.message.receiver,
        receiverName:tmp.data[0].username,
        receiverImg:tmp.data[0].imageUrl,
        message:event.message.message,
        time:event.message.time,
        isRead:event.message.isRead,
        senderDel:event.message.senderDel,
        receiverDel:event.message.receiverDel,
    }
})
// console.log("chat");

  // const wxContext = cloud.getWXContext()
  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}
