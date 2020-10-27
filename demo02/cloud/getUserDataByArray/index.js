// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\getUserDataByArray\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/23 15:02
// * @LastChangeTime: 15:02
// * @Declaration:
// *cloud.callFunction({
//             name: 'getUserDataByArray',
//             data: {
//                 arrayData: involvedUserDataBox
//             }
//return {
// 			targetUserData: targetUserData
// 		}
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database()
// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    try {
        // console.log("获取到数据", event.arrayData);
        if (event.arrayData.length === 0) {
            console.warn("传入数组为空");
            return {
                targetUserData: {data: []}
            }
        }

        const _ = db.command
        let targetUserData = await db.collection('user').where({
            openid: _.in(event.arrayData)
        }).get();
        return {
            targetUserData: targetUserData
        }
    } catch (e) {
        console.error(e)
    }
    return {};
}
