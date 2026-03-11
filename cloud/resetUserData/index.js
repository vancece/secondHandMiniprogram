/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-22 20:01:07
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-22 20:49:43
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const db = cloud.database()

  const targetSafeData = event.userData;

  await db
  .collection('user')
  .where({openid: wxContext.OPENID})
  .update({
      data: {
          username: targetSafeData.username,
          telephone: targetSafeData.telephone,
          gender: targetSafeData.gender,
          schoolName: targetSafeData.schoolName,
          campus: targetSafeData.campus,
          major: targetSafeData.major,
          class: targetSafeData.class,
          country: targetSafeData.country,
          province: targetSafeData.province,
          city: targetSafeData.city
      }
  });

  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}