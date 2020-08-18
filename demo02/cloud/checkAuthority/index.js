/*
 * @Descripttion: 查询有没有在数据库
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-18 17:03:24
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-18 21:11:15
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env:"second-hand-5w4l0"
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

  if(tmp.data.length==0){
    //第一次进来
    await db.collection('user').add({
    data: {
            openid:wxContext.OPENID,
            isAuthorize:false,
            username:"随机",
            imageUrl:"指定",
            telephone:"",
            schoolName:"",
            identified:false,
            campus:"",
            campusNumber:"",
            major:"",
            class:"",
            admissionDate:"",
            dateOfGraduationAdmission:"",
            integral:"",
            favor:[],
            gid:[],
            discussionId:[],
    }
   })
   return false;
  }else{
    //之前来过
    if(tmp.data[0].isAuthorize==true){
      //已经授权
      return true;
    }else{
      //没有授权
      return false;
    }
  }

  //return event.e.detail;
  //return existence;
  //if(existence.result.data[0].length==0){
    //数据库没有该用户，表明是第一次进入，把信息插入数据库
    // await db.collection('user').add({
    // data: {
    //         openid:"wxContext.OPENID",
    //         isAuthorize:false,
    //         username:"随机",
    //         imageUrl:"指定",
    //         telephone:"",
    //         schoolName:"",
    //         identified:false,
    //         campus:"",
    //         campusNumber:"",
    //         major:"",
    //         class:"",
    //         admissionDate:"",
    //         dateOfGraduationAdmission:"",
    //         integral:"",
    //         favor:[],
    //         gid:[],
    //         discussionId:[],
    //       }
    //  })
  //    return "插入数据库";
  //  }
  // else{
  //   //之前已经进入过
  //   if(event.detail.errMsg=="getUserInfo:ok"){
  //     //说明已经授权过了
  //     return true;
  //   }else{
  //     //之前进入过但是没授权
  //     return false;
  //   }
  // }

  

  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}