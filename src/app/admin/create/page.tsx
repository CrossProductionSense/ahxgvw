// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CreateMarketForm } from '@/components/create-market-form';

// No second gate here: admin/layout.tsx already gates every /admin/* route.
export default function AdminCreatePage() {
  return <CreateMarketForm />;
}
