/*
 * @Descripttion: 查询有没有在数据库
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-18 17:03:24
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-20 14:17:20
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV  // 使用当前云环境
})

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();

  //  return await db.collection('test').add({
  //   data: {
  //    description: "event.description",
  //    due: "asdsae"
  //   }
  //  })



  var tmp = await db.collection('user').where({
    openid : wxContext.OPENID
  }).get();

      if(tmp.data[0].isAuthorize==true){
      //已经授权
      return true;
    }else{
      //没有授权
      return false;
    }

  // if(tmp.data.length==0){
  //   //第一次进来
  //   await db.collection('user').add({
  //   data: {
  //           openid:wxContext.OPENID,
  //           isAuthorize:false,
  //           username:"随机",
  //           imageUrl:"指定",
  //           telephone:"",
  //           schoolName:"",
  //           identified:false,
  //           campus:"",
  //           campusNumber:"",
  //           major:"",
  //           class:"",
  //           admissionDate:"",
  //           dateOfGraduationAdmission:"",
  //           integral:"",
  //           favor:[],
  //           gid:[],
  //           discussionId:[],
  //   }
  //  })
  //  return false;
  // }else{
  //   //之前来过
  //   if(tmp.data[0].isAuthorize==true){
  //     //已经授权
  //     return true;
  //   }else{
  //     //没有授权
  //     return false;
  //   }
  // }

}