// /*
// * @Author: vancece
// * @Time: 2020/10/21 21:38
// * @ChangeTime: 2020/10/21 21:38
// * @Declaration: 这是检查文本内容、图片内容的云函数，检查的内容通过type进行区别
// */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    console.log(event)
    if (event.type === 'checkTextContent') {
        console.log("Type: Text");
        const result = await cloud.openapi.security.msgSecCheck({
            content: event.content
        });
        if (result.errCode === 87014) {
            console.log("不合法");
        }
        else {
            console.log("合法");
        }
    }


    return {
        event,
        openid: wxContext.OPENID,
        appid: wxContext.APPID,
        unionid: wxContext.UNIONID,
    }

}
