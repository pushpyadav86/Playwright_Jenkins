import {test as baseTest} from '../fixtures/pom-fixture.ts';  
import CommonUtils from '../utils/CommonUtils.ts';

type CommonFixtures = {
    commonUtils : CommonUtils;
    // Define any common fixtures here if needed
}

export const test = baseTest.extend<CommonFixtures>({
    commonUtils: async ({}, use) => {
        await use(new CommonUtils());
    }   

})
export { expect } from "@playwright/test";
