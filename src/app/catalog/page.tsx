import { Header } from '@/components/layout/Header';
import { RestaurantExplorer } from '@/components/home/RestaurantExplorer';

export default function CatalogPage() {
    return (
        <div className="page-enter">
            <Header />
            <RestaurantExplorer />
        </div>
    );
}
