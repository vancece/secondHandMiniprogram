/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-18 18:44:05
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-20 15:25:42
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const db = cloud.database();

  var tmp = await db.collection('user').where({
    openid : wxContext.OPENID
  }).get();

  return await db.collection('user').doc(tmp.data[0]._id).update({
    // data 传入需要局部更新的数据
    data: {
      isAuthorize: true,
      username:event.e.detail.userInfo.nickName,
      imageUrl:event.e.detail.userInfo.avatarUrl,
      unionid:wxContext.UNIONID
    }
  })
  //return tmp;
  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}