// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\getUserAllData\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/20 16:39
// * @LastChangeTime: 16:39
// * @Declaration:
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init()
const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
    var returnResult;
    const wxContext = cloud.getWXContext()
    try {
        return await db
            .collection('user')
            .where({
                openid: wxContext.OPENID
            })
            .limit(1)
            .get();
    } catch (e) {
        console.error(e);
    }
}
