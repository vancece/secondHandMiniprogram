/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-18 13:10:46
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-18 13:37:20
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database();
const _ = db.command;
const MAX_LIMIT = 10

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  return await db.collection('goods')
  .orderBy('purchasePrise-sellingPrise', 'desc')
  // 取按 orderBy 排序之后的前 10 个
  .skip(event.count * MAX_LIMIT).limit(MAX_LIMIT)
  .get()
  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}