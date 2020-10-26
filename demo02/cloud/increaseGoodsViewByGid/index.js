// @Author: vancece
// @Time: 2020/9/13 13:23
// @ChangeTime: 2020/9/13 13:23
// @Declaration: 通过传入的gid参数将该商品的浏览数量增加1
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext();
    const db = cloud.database();

    // console.log("目标的gid是");
    // console.log(event.gid);

    try {
        //1.获取数据
        let goodsCursor = await db.collection('goods').doc(event.gid);
        let goodsData = await goodsCursor.get();
        goodsData = goodsData.data;
        // console.log("goodsData");
        // console.log(goodsData);

        let view = goodsData.view;
        ++view;

        let hot = goodsData.hot + view;
        // console.log("hot");
        // console.log(hot);
        // console.log("当前访问量");
        // console.log(view);
        //2.更新数据
        goodsCursor.update({
            data: {
                view: view,
                hot: hot
            }
        });

        return {
            status: 'ok'
        }
    } catch (err) {
        console.error(err);
    }

    return {
        event,
        openid: wxContext.OPENID,
        appid: wxContext.APPID,
        unionid: wxContext.UNIONID,
    }
}
