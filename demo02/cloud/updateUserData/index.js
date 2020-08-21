// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\updateUserData\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/20 23:59
// * @LastChangeTime: 23:59
// * @Declaration: 升级用户数据,返回更新时间
// -->
// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init()
const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    const n = Date.now() + 8 * 3600000;
    const date = new Date(n);
    // const Y = date.getFullYear() + '年';
    // const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '月';
    // const D = date.getDate() < 10 ? '0' + date.getDate() : date.getDate() + '日';
    // const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
    // const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
    // const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
    const Y = date.getFullYear() + '年';
    const M = (date.getMonth() + 1) + '月';
    const D = date.getDate() + '日';
    const h = date.getHours() + ':';
    const m = date.getMinutes() + ':';
    const s = date.getSeconds();
    const targetSafeData = event.userData;
    targetSafeData.lastLoginTime = (Y + M + D + " " + h + m + s);
    try {
        await db
            .collection('user')
            .where({openid: wxContext.OPENID})
            .update({
                data: {
                    username: targetSafeData.username,
                    imageUrl: targetSafeData.imageUrl,
                    telephone: targetSafeData.telephone,
                    schoolName: targetSafeData.schoolName,
                    campus: targetSafeData.campus,
                    campusNumber: targetSafeData.campusNumber,
                    major: targetSafeData.major,
                    class: targetSafeData.class,
                    admissionDate: targetSafeData.admissionDate,
                    dateOfGraduationAdmission: targetSafeData.dateOfGraduationAdmission,
                    favor: targetSafeData.favor,
                    discussionId: targetSafeData.discussionId,
                    gender: targetSafeData.gender,
                    unionid: targetSafeData.unionid,
                    lastLoginTime: targetSafeData.lastLoginTime,
                    isAuthorize: targetSafeData.isAuthorize,
                    country: targetSafeData.country,
                    province: targetSafeData.province,
                    city: targetSafeData.city
                }
            });

        return {
            lastLoginTime: (Y + M + D + " " + h + m + s)
        }
    } catch (e) {
        console.error(e);
    }
}
