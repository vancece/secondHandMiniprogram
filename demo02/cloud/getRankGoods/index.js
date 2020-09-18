/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-18 12:50:31
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-18 13:39:49
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database();
const _ = db.command;

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  return await db.collection('goods')
  .orderBy('hot', 'desc')
  .orderBy('view',"desc")
  // 取按 orderBy 排序之后的前 10 个
  .limit(10)
  .get()
  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}