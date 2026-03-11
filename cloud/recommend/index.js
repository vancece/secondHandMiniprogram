/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-12 10:36:29
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-25 22:06:41
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database()


// 云函数入口函数
exports.main = async (event, context) => {
  return await db.collection('goods').where({
    sort: event.type,
    status:1
  })
  .skip((event.count-1)*10).limit(10)
  .get()

 
}