import React from 'react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="glass border-t border-bg-light mt-12">
      <div className="container">
        <div className="py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-lg">🌿</span>
                </div>
                <h2 className="text-xl font-bold">Chrono-Culinary Garden</h2>
              </div>
              <p className="text-text-muted text-sm">
                Where history meets flavor, sound meets collaboration, and plants evolve with your journey.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-bold mb-4">Features</h3>
              <ul className="space-y-2">
                <li><a href="/kitchen" className="text-text-muted hover:text-primary text-sm">Time-Traveling Kitchen</a></li>
                <li><a href="/sound" className="text-text-muted hover:text-primary text-sm">Global Sound Canvas</a></li>
                <li><a href="/plant" className="text-text-muted hover:text-primary text-sm">Symbiotic Pet Plant</a></li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-bold mb-4">Connect</h3>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-lg bg-bg-light flex items-center justify-center hover:bg-primary transition-colors">
                  <span>🐦</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-bg-light flex items-center justify-center hover:bg-primary transition-colors">
                  <span>💬</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-bg-light flex items-center justify-center hover:bg-primary transition-colors">
                  <span>📚</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-bg-light flex items-center justify-center hover:bg-primary transition-colors">
                  <span>🎮</span>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-bg-light mt-8 pt-8 text-center text-sm text-text-muted">
            <p>© {currentYear} Chrono-Culinary Garden. An experimental fusion of history, sound, and life.</p>
            <p className="mt-2">All recipes are AI-generated. Plants are procedurally animated. Sounds are collaboratively created.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
