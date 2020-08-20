// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\checkUserExit\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/20 15:17
// * @LastChangeTime: 15:17
// * @Declaration: 检查用户是否已经存在于数据库中，如果是，返回true，如果不是，返回false
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init()
const db = cloud.database();

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext();
    try {
        var result = await db
            .collection('user')
            .where({
                openid: wxContext.OPENID
            })
            .limit(1)
            .count();
        return {
            exit: Boolean(result.total),
        }
    } catch (e) {
        console.error(e);
    }
}
