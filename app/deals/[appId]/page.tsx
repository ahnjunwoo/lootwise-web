import { DealDetailView } from "@/components/deals/deal-detail";

type DealDetailPageProps = {
  params: Promise<{
    appId: string;
  }>;
};

export default async function DealDetailPage({ params }: DealDetailPageProps) {
  const { appId } = await params;

  return <DealDetailView appId={appId} />;
}

