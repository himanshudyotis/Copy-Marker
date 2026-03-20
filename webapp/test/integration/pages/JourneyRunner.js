sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zcopymarker/zcopymarker/test/integration/pages/ZC_COPY_MARKERList",
	"zcopymarker/zcopymarker/test/integration/pages/ZC_COPY_MARKERObjectPage"
], function (JourneyRunner, ZC_COPY_MARKERList, ZC_COPY_MARKERObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zcopymarker/zcopymarker') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_COPY_MARKERList: ZC_COPY_MARKERList,
			onTheZC_COPY_MARKERObjectPage: ZC_COPY_MARKERObjectPage
        },
        async: true
    });

    return runner;
});

