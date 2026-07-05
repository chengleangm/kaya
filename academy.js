/* =========================================================
   MARKETING STRATEGY TABS (academy.html only)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const marketingTabs = document.getElementById('marketing-tabs');
  if (!marketingTabs) return;

  const strategies = {
    local: {
      title: 'Local Cambodian Clients',
      desc: 'Most local clients have never tried Pilates before — the strategy starts with education, not discounts.',
      points: [
        'Khmer-language content explaining what Pilates is and why it helps posture and back pain',
        'Before-and-after posture stories and real client testimonials',
        'Partnerships with local wellness pages and Cambodian influencers',
        'Referral incentives for friends and family bookings',
        'Affordable entry offers to lower the first-time barrier',
      ],
    },
    foreigners: {
      title: 'Foreigners & Travelers',
      desc: 'Expats and visitors already understand Pilates — the strategy is visibility and convenience.',
      points: [
        'English-language Instagram and TikTok content targeting Siem Reap visitors',
        'Google Business and TripAdvisor optimization for "things to do in Siem Reap"',
        'Partnerships with hotels, guesthouses, and wellness retreats',
        'Drop-in single-session bookings designed for short stays',
        'Reviews and word-of-mouth from the expat community',
      ],
    },
    phnompenh: {
      title: 'Phnom Penh Pre-Launch',
      desc: 'Build demand in Phnom Penh before the studio opens, so day one already has a client base.',
      points: [
        'Waitlist landing page collecting leads ahead of launch',
        'Local Phnom Penh social media ads targeting wellness-minded audiences',
        'Early-bird founding member pricing for the first sign-ups',
        'Partnerships with Phnom Penh gyms, spas, and wellness communities',
        'Countdown content building anticipation before opening day',
      ],
    },
  };

  const panelTitle = document.getElementById('marketing-panel-title');
  const panelDesc = document.getElementById('marketing-panel-desc');
  const panelList = document.getElementById('marketing-panel-list');

  const renderStrategy = (key) => {
    const strategy = strategies[key];
    if (!strategy) return;

    panelTitle.textContent = strategy.title;
    panelDesc.textContent = strategy.desc;

    panelList.innerHTML = '';
    strategy.points.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      panelList.appendChild(li);
    });
  };

  marketingTabs.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      marketingTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderStrategy(btn.dataset.tab);
    });
  });

  renderStrategy('local');

});
