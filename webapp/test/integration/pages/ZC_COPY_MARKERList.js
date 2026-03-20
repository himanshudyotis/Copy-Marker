sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zcopymarker.zcopymarker',
            componentId: 'ZC_COPY_MARKERList',
            contextPath: '/ZC_COPY_MARKER'
        },
        CustomPageDefinitions
    );
});