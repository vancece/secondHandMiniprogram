const evilTextCheck = function (content) {
    return new Promise(resolve => {
        // 0、正常；1、政治；2、色情；3、辱骂/低俗；4、暴恐/毒品；5、广告/灌水；6、迷信/邪教；7、其他违法（如跨站追杀/恶意竞争等）；8、综合；9、联系方式/链接 EvilKeywords（恶意关键词组）
        let EvilWord = '';
        wx.serviceMarket.invokeService({
            service: 'wxee446d7507c68b11',
            api: 'msgSecCheck',
            data: {
                "Action": "TextApproval",
                "Text": content
            },
        }).then(res => {
            let result = res.data.Response;
            let EvilToken;
            if (result.EvilTokens.length === 0) {
                // console.log("毫无罪恶");
                resolve({
                    result: true,
                    evilWord: ''
                });
                return ;
            }
            for (let i = 0; i < result.EvilTokens.length; ++i) {
                EvilToken = result.EvilTokens[i];
                // console.log(EvilToken);
                let evilArray = [1, 2, 3, 4, 6, 8];
                for (let j = 0;j < evilArray.length;++j) {
                    if (Number(EvilToken.EvilType) === evilArray[j] ) {
                        // console.log("罪恶至极");
                        // console.log(EvilToken.EvilKeywords[i]);
                        resolve({
                            result: false,
                            evilWord: EvilToken.EvilKeywords[i]
                        });
                        return ;
                    }
                }
            }
            resolve({
                result: true,
                evilWord: ''
            });
        });
    })
}

//一定要在这里面注册，否则没有用
module.exports = {
    evilTextCheck: evilTextCheck
}
