// @Author: vancece
// @Time: 2020/9/13 11:23
// @ChangeTime: 2020/9/13 11:23
// @Declaration: 用户通过传入的gid删除收藏的gid
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    const db = cloud.database();
    try {
        //0.获取用户传入的输入
        const targetGid = event.gid;
        // console.log("获取到传入的参数是");
        // console.log(targetGid);

        //1.获取用户收藏的数据
        let targetUserCursor = await db.collection('user').where({
            openid: wxContext.OPENID
        }).limit(1);
        let userData = await targetUserCursor.get();
        userData = userData.data[0];
        // console.log("获取到用户的数据");
        // console.log(userData);

        //2.查看要删除的收藏数据是否在用户列表之中
        let newFavor = [];
        let targetIndex = -1;
        let isInFavor = false;
        for (let i = 0; i < userData.favor.length; i++) {
            if(targetGid === userData.favor[i]) {
                isInFavor = true;
                targetIndex = i;
            }
        }

        if(!isInFavor) {
            return {
                status: 'no'
            }
        }

        //3.如果是在要删除的数组中的话
        for (let i = 0; i < userData.favor.length; i++) {
            if(i !== targetIndex) {
                newFavor.push(userData.favor[i]);
            }
        }

        // console.log("得到加工后的数组为");
        // console.log(newFavor);
        //4.更新数据库的数据
        targetUserCursor.update({
            data:{
               favor: newFavor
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
