import React from 'react';

import CompanyProfile from './CompanyProfile';
import { getUserSession } from '@/lib/core/session';

const CompanyPage = async() => {


    const user = await getUserSession();

console.log("User:", user);
console.log("User ID:", user?.id);
console.log("User Name:", user?.name);

return <CompanyProfile recruiter={user} />;
    console.log("user Session in company page " , user)
    return (
        <div>
            <CompanyProfile recruiter={user}></CompanyProfile>
            
        </div>
    );
};

export default CompanyPage;