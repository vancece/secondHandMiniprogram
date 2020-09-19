/*
 * @Descripttion: 获取用户全部信息
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-20 15:17:52
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-20 15:21:59
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();


  return await db.collection('user').where({
    openid : wxContext.OPENID
  }).get();

  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}
