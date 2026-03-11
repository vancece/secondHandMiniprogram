// @Author: vancece
// @Time: 2020/9/11 19:36
// @ChangeTime: 2020/9/11 19:36
// @Declaration: 从用户中移除收藏的商品，传入gid
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext();
    const db = cloud.database();
    // console.log("gid");
    // console.log(event.gid);
    try {
        //1.获取用户的favor
        let favorData = await db.collection('user').where({
            openid: wxContext.OPENID
        }).limit(1).get();
        favorData = favorData.data[0].favor;
        // console.log("favorData");
        // console.log(favorData);

        //2.创建一个变量用来记录要删除的商品是否在favor数组中，如果不在的话，就不用更新数据库了
        let isExit = false;
        let index = -1;
        for (let i = 0; i < favorData.length; i++) {
            if (favorData[i] === event.gid) {
                isExit = true;
                index = i;
                break;
            }
        }

        //3.如果存在于数组中的话，从收藏数组中去除掉那个取消收藏的gid
        if (isExit) {
            // console.log("存在于数组中");
            let newFavorData = [];
            let i = 0; //favorData
            let j = 0; //newFavorData
            while (i < favorData.length) {
                if (i !== index) {
                    newFavorData[j] = favorData[i];
                    ++j;
                }
                ++i;
            }

            // console.log("移除掉收藏后的数组是");
            // console.log(newFavorData);
            //4.写入数据库中
            db.collection('user').where({
                openid: wxContext.OPENID
            }).update({
                data: {
                    favor: newFavorData
                }
            });
        }


        return {
            openid: wxContext.OPENID,
            appid: wxContext.APPID,
            unionid: wxContext.UNIONID,
        };
    } catch (err) {
        console.error(err)
    }

}
