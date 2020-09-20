/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-12 10:36:29
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-12 19:09:50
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
  .get({
    success: function(res) {
      // res.data 是包含以上定义的两条记录的数组
      console.log(res)
    }
  })

 
}