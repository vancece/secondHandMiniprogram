// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\getGoodsDataByDefaultId\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/22 17:18
// * @LastChangeTime: 17:18
// * @Declaration: 通过传入参数_id（商品的默认_id来返回商品数据
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database();
// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    // console.log(event._id);
    return db.collection('goods')
        .doc(event._id).get();
}
