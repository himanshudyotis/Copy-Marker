sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'zcopymarker.zcopymarker',
            componentId: 'ZC_COPY_MARKERObjectPage',
            contextPath: '/ZC_COPY_MARKER'
        },
        CustomPageDefinitions
    );
});