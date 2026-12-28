
import { getCompanies } from '@/lib/api/companies';
import CompaniesReviewClient from '@/components/dashboardComponents/CompaniesReviewClient';

const AdminCompaniesPage = async () => {
    const companies = await getCompanies();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Companies</h1>
                <p className="text-sm text-default-500 mt-1">
                    Review and manage company registration requests.
                </p>
            </div>

            <CompaniesReviewClient companies={companies || []} />
        </div>
    );
};

export default AdminCompaniesPage;
