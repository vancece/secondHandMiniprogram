/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-19 14:09:55
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-19 14:46:59
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const db = cloud.database();

  return await db.collection('identification').add({
    data:{
      openid:wxContext.OPENID,
      idcard:event.student.idcard,
      schoolName:event.student.schoolName,
      education:event.student.education,
      Enrollment:event.student.Enrollment,
      educationalSystem:event.student.educationalSystem,
      picturesUrl:event.student.picturesUrl,
      isIdentify:event.student.isIdentify,
      date:new Date()
    }
  })
  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}