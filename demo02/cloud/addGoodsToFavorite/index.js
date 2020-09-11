// @Author: vancece
// @Time: 2020/9/11 16:58
// @ChangeTime: 2020/9/11 16:58
// @Declaration: 用户将商品添加收藏,传入gid参数

const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext();
    const db = cloud.database();
    // console.log(event.gid);
    try {
        //1.获取用户的favor
        let favorData = await db.collection('user').where({
            openid: wxContext.OPENID
        }).limit(1).get();
        favorData = favorData.data[0].favor;
        // console.log("favorData");
        // console.log(favorData);

        //2.检查是否有该商品
        await db.collection('goods').doc(event.gid).get().then(() => {
            //检查数组是否已经有该商品
            for (let i = 0; i < favorData.length; i++) {
                if (favorData[i] === event.gid) {
                    return {
                        openid: wxContext.OPENID,
                        appid: wxContext.APPID,
                        unionid: wxContext.UNIONID,
                    }
                }
            }
            //3.进行收藏数据的插入
            favorData.push(event.gid);
            //4.进行数据的更新
            db.collection('user').where({
                openid: wxContext.OPENID
            }).update({
                data: {
                    favor: favorData
                }
            });
        });


        return {
            openid: wxContext.OPENID,
            appid: wxContext.APPID,
            unionid: wxContext.UNIONID,
        }
    } catch (err) {
        console.error(err)
    }

}
