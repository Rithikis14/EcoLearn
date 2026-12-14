import { useState } from 'react';
import { Award, CheckCircle2, Gift } from 'lucide-react';
import { Layout } from '../components/ui/Layout';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';
import { usePoints } from '../context/PointsContext';
import type { Reward } from '../types';

const rewards: Reward[] = [
  {
    id: 'eco-tshirt',
    title: 'Organic Cotton Eco Tee',
    description: '100% GOTS-certified organic cotton t-shirt with minimalist botanical print.',
    cost: 7200,
    category: 'Apparel',
    imageUrl:
      'https://brownliving.in/cdn/shop/files/whale-kids-unisex-organic-cotton-t-shirt-white-ek-saath-sustainable-kids-t-shirts-brown-living-hn-kt-whale-wh-2-764482.jpg?v=1719903615',
  },
  {
    id: 'eco-cap',
    title: 'Recycled Twill Cap',
    description: 'Breathable everyday cap crafted from post-consumer recycled fibers.',
    cost: 6500,
    category: 'Accessories',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvv5yCGftcQDhtTZN1l1-Ua_ko2Pkoq-rHzQ&s',
  },
  {
    id: 'eco-kit',
    title: 'Zero-Waste Starter Kit',
    description: 'Curated bundle with organic tote, bamboo coaster, and reusable cutlery.',
    cost: 9400,
    category: 'Bundle',
    featured: true,
    imageUrl:
      'https://image.made-in-china.com/202f0j00ZhjklowyPCbI/Custom-5-Star-Luxury-Eco-Friendly-Biodegradable-Hotel-Guest-Room-Disposable-Amenities-Toiletries-Set-Manufacturers.webp',
  },
  {
    id: 'laptop-sleeve',
    title: 'Upcycled Felt Laptop Sleeve',
    description: 'Protective 15.6-inch sleeve made from upcycled industrial felt.',
    cost: 9600,
    category: 'Gear',
    imageUrl:
      'https://5.imimg.com/data5/QD/ZR/KX/SELLER-21589660/laptop-sleeve-15-6-inch.jpg',
  },
];

export function RedeemPage() {
  const { totalPoints } = usePoints();
  const [redeemedId, setRedeemedId] = useState<string | null>(null);

  return (
    <Layout className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Badge tone="emerald" className="mb-3">
              <Gift className="h-3.5 w-3.5" />
              Rewards Store
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-eco-ink">
              Redeem Your Eco-Points
            </h1>
            <p className="mt-2 text-eco-ink-muted max-w-2xl">
              Exchange points earned from courses, challenges, and games for sustainable gear.
            </p>
          </div>
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-eco-amber-soft border border-amber-500/20 self-start">
            <Award className="h-5 w-5 text-eco-amber" />
            <span className="text-sm font-semibold text-amber-900 tabular-nums">
              Available Balance: {totalPoints.toLocaleString()} pts
            </span>
          </div>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rewards.map((item) => {
            const canAfford = totalPoints >= item.cost;
            const isRedeemed = redeemedId === item.id;

            return (
              <StaggerItem key={item.id}>
                <Card
                  hoverable
                  className={`overflow-hidden h-full flex flex-col ${
                    item.featured ? 'ring-2 ring-eco-amber/50' : ''
                  }`}
                >
                  <div className="bg-eco-muted/60 h-48 flex items-center justify-center p-4 relative">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain rounded-lg"
                    />
                    {item.featured && (
                      <Badge tone="amber" className="absolute top-3 right-3">
                        Popular
                      </Badge>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-xs font-semibold uppercase tracking-wider text-eco-ink-muted mb-1">
                      {item.category}
                    </span>
                    <h2 className="font-display text-lg font-bold text-eco-ink mb-1.5">
                      {item.title}
                    </h2>
                    <p className="text-sm text-eco-ink-muted mb-5 flex-1">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between mb-4 pt-3 border-t border-eco-border">
                      <span className="text-xs text-eco-ink-muted">Cost</span>
                      <span className="font-display font-bold text-eco-ink tabular-nums">
                        {item.cost.toLocaleString()} pts
                      </span>
                    </div>

                    <Button
                      variant={isRedeemed ? 'secondary' : 'primary'}
                      disabled={!canAfford || isRedeemed}
                      onClick={() => setRedeemedId(item.id)}
                      className="w-full"
                    >
                      {isRedeemed ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-eco-forest" />
                          Requested
                        </>
                      ) : canAfford ? (
                        'Redeem Reward'
                      ) : (
                        `Need ${(item.cost - totalPoints).toLocaleString()} more pts`
                      )}
                    </Button>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </Layout>
  );
}
