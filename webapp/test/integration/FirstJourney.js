sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZC_COPY_MARKERList.iSeeThisPage();
            Then.onTheZC_COPY_MARKERList.onTable().iCheckColumns(1, {"article_size":{"header":"Article Size"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZC_COPY_MARKERList.onFilterBar().iExecuteSearch();
            
            Then.onTheZC_COPY_MARKERList.onTable().iCheckRows();

            When.onTheZC_COPY_MARKERList.onTable().iPressRow(0);
            Then.onTheZC_COPY_MARKERObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});