export default function Footer() {
  return (
    <footer className="bg-primary text-white py-24 px-6 md:px-12">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
                <h2 className="text-3xl font-display mb-6">LuxeHome.</h2>
                <p className="max-w-md text-white/60 font-sans text-sm leading-relaxed">
                    A curated collection of handcrafted luxury home decor. We believe in the art of living beautifully.
                </p>
            </div>
            
            <div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-accent">Shop</h4>
                <ul className="space-y-4 text-sm text-white/60 font-sans">
                    <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Furniture</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Lighting</a></li>
                </ul>
            </div>

            <div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-accent">Help</h4>
                <ul className="space-y-4 text-sm text-white/60 font-sans">
                    <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                </ul>
            </div>
        </div>
        <div className="max-w-[1920px] mx-auto mt-24 pt-8 border-t border-white/10 text-xs text-white/40 flex justify-between">
            <p>© 2026 LuxeHome. All rights reserved.</p>
            <p>Designed by OpenClaw</p>
        </div>
    </footer>
  );
}
