/* 247Bet info pages (terms, privacy, FAQ...). Loaded the first time one is opened. */
window.Q247_INFO = function (X) { return ({
    bonus: function () {
      var W = X.PROMO.welcome, K = X.PROMO.weekend, sl = W.slip;
      var slip = "<b>a slip of " + sl.matches + " or more matches</b>, with <b>every match at odds " + sl.odds + " or higher</b>, staking at least KES " + X.k0(sl.stake);
      return { title: "Bonuses & affiliates", html: [
        "<p>Bonus money goes into your <b>bonus balance</b>. It is play-only: you stake it by switching on <b>Use bonus</b> on your bet slip when the slip meets the bonus part's rule. A bonus bet is paid fully from bonus and never mixed with cash. If it wins, you receive the <b>winnings</b> in cash (the bonus stake is not returned). If it loses, that bonus stake is used up. You can stake any amount from KES 50 up to the part; the rest stays for another slip. While you have welcome, referral or Saturday bonus balance you cannot withdraw. "+((X.PROMO.reg2 && X.PROMO.reg2.on) ? "<b>The KES 1,000 sign-up bonus is different:</b> the whole balance is staked on one slip each time, and it never locks withdrawals. " : "")+" You can forfeit it at any time (we remove the bonus, never your own deposit).</p>",
        ((X.PROMO.reg2 && X.PROMO.reg2.on) ? "<h3>KES 1,000 sign-up bonus</h3><ul><li>Free for new accounts, no deposit needed. One per phone number and device. It is checked at sign-up and again when you place your first bonus bet: it may be held for a check, refused or removed, where accounts appear to share a phone. A limited number of first bets are accepted each day. Valid 7 days from sign-up; both bets must be placed in that time.</li><li>Bet 1: the whole bonus on exactly 2 virtual matches, each at 2.00 or higher, total odds 10.00 or less.</li><li>Bet 2, only if bet 1 wins: all the winnings of bet 1 on exactly 2 virtual matches, each at 1.50 or higher, total odds 5.00 or less.</li><li>Winnings of bet 2 are paid to cash, up to KES " + X.k0(X.PROMO.reg2.cap) + ". The bonus stake is not returned. A loss ends the bonus.</li><li>Virtual matches before kick-off only. No in-play, cash out or boost. If a match is voided and no other pick on the slip has lost, the stake returns and you bet that step again. If another pick has lost, the bonus ends.</li></ul><h3>First-deposit bonus</h3><ul><li>Your first deposit of KES " + X.k0(W.min) + " or more gets " + W.pct + "% extra on the whole amount, up to KES " + X.k0(W.max) + ". It needs 5+ matches with at least 1 virtual (not in-play), every match at 2.0 or higher, minimum stake KES " + X.k0(sl.stake) + ", winnings up to KES 50,000. It expires after " + W.days + " days. One per M-Pesa number.</li></ul><p>Bonuses you already hold keep their own rules.</p>" : "<h3>First-deposit bonus</h3><ul><li>Your first deposit of KES " + X.k0(W.min) + " or more gets " + W.pct + "% extra, up to KES " + X.k0(W.max) + ". It needs 5+ matches with at least 1 virtual (not in-play), every match at 2.0 or higher. It expires after " + W.days + " days. One per M-Pesa number.</li></ul>"),
        "<h3>Saturday bonus</h3><ul><li><b>" + K.pct + "%</b> on your first deposit of the Saturday (East Africa time), minimum deposit KES " + X.k0(K.min) + ", maximum bonus KES " + X.k0(K.max) + ".</li><li>Use it on " + slip + ". Expires after " + K.days + " days.</li><li>A deposit under KES " + X.k0(K.min) + " does not use up the day: your first deposit of KES " + X.k0(K.min) + " or more that Saturday qualifies.</li><li>Not available if your welcome bonus was earned the same day.</li></ul>",
        "<h3>Affiliate program</h3><ul><li>Earn <b>25% revenue share, growing to a maximum of 45%</b>, on the players you refer, for as long as they play (sports, jackpots, Aviator and casino games and virtual football), plus <b>5%</b> of the revenue share of affiliates you refer.</li><li>Every affiliate is approved before earning. Self-referrals, fake accounts and accounts on the same device do not qualify.</li></ul>",
        "<h3>Referral bonus</h3><ul><li>Invite a friend with your link or code. When they make a first deposit of KES 200 or more, you get a KES 100 bonus (added to your bonus balance) with the slip rule of 5+ matches, every match at 2.0+. Up to 10 rewards.</li><li>Not paid for self-referrals, players on your device, or if you are an approved affiliate (affiliates earn commission instead).</li></ul><h3>Share and earn</h3><ul><li>Any player who is not an affiliate can share a bet slip. The picks are locked, and every friend chooses their own stake.</li><li>When a shared bet wins, <b>5% of the winnings</b> (return minus stake) goes to the player who shared it as a share bonus, taken from the winner. It never locks withdrawals and lasts 14 days after the last credit.</li><li>A share bonus is staked on 5+ matches, every match at odds 2.0 or higher, minimum stake KES 50.</li><li>No bonus for bets placed by yourself or from your own device.</li></ul><h3>Super 5 Predictor</h3><ul><li>Free to enter. Predict the exact score of 5 matches. <b>5 of 5</b> wins cash; <b>4 of 5</b> and <b>3 of 5</b> win bonus balance. Fewer than 3 wins nothing.</li></ul><h3>Multibet boost</h3><ul><li>Build a slip of 3 or more picks, each at odds of " + (X.BOOSTCFG || X.DEFBOOST).minOdds.toFixed(2) + " or higher, and earn a boost on your winnings if the slip wins. The boost grows with every qualifying pick.</li><li>The boost is a percentage of your winnings (return minus stake), set when you place the bet, and paid only if the whole slip wins.</li></ul><h3>Fair play</h3><ul><li>Abuse (multiple accounts, matched or hedged betting) can void bonuses and winnings.</li><li>We may change or end offers at any time. 18+ only. Bet responsibly.</li></ul>"].join("") };
    },
    boost: function () {
      var B = X.BOOSTCFG || X.DEFBOOST, L = B.ladder, rows = L.map(function (r, i) {
        var nx = L[i + 1], range = nx ? (nx[0] - 1 > r[0] ? r[0] + " to " + (nx[0] - 1) : String(r[0])) : r[0] + " or more";
        return "<li><b>" + range + " picks:</b> " + r[1] + "% boost</li>";
      }).join("");
      return { title: "Multibet boost", html: [
        "<p>Build a multibet and we add a boost to your winnings. The more qualifying picks, the bigger the boost.</p>",
        "<h3>The boost ladder</h3><ul>" + rows + "</ul>",
        "<h3>How it works</h3><ul>",
        "<li>A pick counts only at odds of <b>" + B.minOdds.toFixed(2) + " or higher</b>.</li>",
        "<li>The boost is a percentage of your <b>winnings</b> (your return minus your stake). Example: stake KES 100, total odds 104.05, return KES 10,405, winnings KES 10,305, so a 3% boost is KES 309.15.</li>",
        "<li>It is worked out by us when you place the bet and is shown in My bets. The figure on your slip is the one we apply.</li>",
        "<li>Paid only when the whole slip wins, together with your winnings. A lost slip earns no boost.</li>",
        "<li>If a match is voided and the qualifying picks fall below the minimum, or into a lower tier, the boost is recalculated on the picks that remain.</li>",
        "<li>The most we add as a boost is <b>KES " + X.k0(B.maxBoost) + "</b> per bet, and the maximum payout (KES " + X.k0(X.LIM.bet.maxPayoutSingle) + " single, KES " + X.k0(X.LIM.bet.maxPayoutMulti) + " multi) still applies.</li>",
        "<li>Bets used for a bonus task also earn the boost. We may change or end the boost at any time. 18+ only. Bet responsibly.</li></ul>"
      ].join("") };
    },
    rg: function () {
      return {
        title: "Responsible gambling policy",
        html: [
          "<p>Betting should be entertainment, never a way to make money or fix money problems. This policy explains what we do to keep it that way, and the tools you can use today.</p>",
          "<h3>Our commitments</h3><ul>",
          "<li><b>Adults only.</b> You must be 18 or older to sign up, and by signing up you confirm your age. We may ask for proof of age at any time.</li>",
          "<li><b>No pressure.</b> We do not present betting as a way out of money trouble or encourage you to chase losses.</li>",
          "<li><b>Built-in caps.</b> Each slip is limited to " + X.kes(X.LIM.bet.minStake) + " minimum and " + X.kes(X.LIM.bet.maxStake) + " maximum stake, and winnings are capped at " + X.kes(X.LIM.bet.maxPayoutSingle) + " on a single bet and " + X.kes(X.LIM.bet.maxPayoutMulti) + " on a multi bet.</li>",
          "<li><b>Breaks are firm.</b> Once a break starts it cannot be cut short.</li></ul>",
          "<h3>Tools you can use now</h3>",
          '<div class="cards two">',
          "<div><b>Daily deposit limit</b><span>Set the most you can deposit in any 24 hours. You can lower it at any time and it starts at once. Only support can raise it.</span></div>",
          "<div><b>Self-exclusion</b><span>Pause your account for 1 day, 7 days, 30 days, 6 months or 1 year. You cannot bet or deposit until it ends. You can still withdraw your money.</span></div></div>",
          "<p>Find both under <b>Account &rsaquo; Safer play</b> after you log in, or tap <b>Safer play</b> at the bottom of any page. For help, open live chat and tap <b>Talk to a human</b>.</p>",
          '<div class="help"><h3>Get free, confidential help</h3><ul><li><a href="https://www.begambleaware.org" target="_blank" rel="noopener noreferrer">BeGambleAware</a>: independent advice, tools and support.</li><li><a href="https://www.gamcare.org.uk" target="_blank" rel="noopener noreferrer">GamCare</a>: a UK charity with a helpline and live chat.</li><li><a href="https://www.gamblersanonymous.org" target="_blank" rel="noopener noreferrer">Gamblers Anonymous</a>: peer support for people who want to stop.</li><li><a href="https://www.befrienderskenya.org" target="_blank" rel="noopener noreferrer">Befrienders Kenya</a>: free emotional support if you are struggling to cope.</li></ul><p>These organisations are independent and are not run by us. You can also block gambling sites on your devices for free with <a href="https://www.betblocker.org" target="_blank" rel="noopener noreferrer">BetBlocker</a>.</p></div>',
          "<h3>Know the warning signs</h3><ul>",
          "<li>Betting more than you planned, or for longer than you planned.</li>",
          "<li>Chasing losses, or betting to win back what you lost.</li>",
          "<li>Borrowing money, or using rent, food or school-fee money to bet.</li>",
          "<li>Feeling anxious, irritable or guilty about your betting, or hiding it from people close to you.</li>",
          "<li>Betting taking over time you used to spend on family, work or friends.</li></ul>",
          "<h3>Staying in control</h3><ul>",
          "<li>Decide your budget before you start, and stop when it is gone.</li>",
          "<li>Only use money you can afford to lose.</li>",
          "<li>Do not bet when you are upset, tired or have been drinking.</li>",
          "<li>Take regular breaks, and keep other things in your life going.</li></ul>",
          "<h3>Keeping under-18s out</h3>",
          '<p>Under-18s may not open an account or bet. If you share a phone or computer with a young person, keep your login private and consider free blocking software such as <a href="https://www.betblocker.org" target="_blank" rel="noopener noreferrer">BetBlocker</a>.</p>',
          "<h3>Need help?</h3>",
          "<p>If gambling is hurting you or someone close to you, talk to someone you trust, your doctor or a counsellor. You can also ask us to close your account" + (X.MAIL ? ": " + X.mailLink("Close my account") : "") + ". Read how we protect players in " + X.btnLink("protection", "Player protection") + ".</p>",
          '<p class="fine">Last reviewed December 2026. We review this policy at least once a year.</p>'
        ].join("")
      };
    },

    faq: function () {
      var D = X.LIM.dep, W = X.LIM.wd, B = X.LIM.bet, G = X.LIM.game, R = X.LIM.ref, pc = Math.round(W.fee * 100), WL = X.PROMO.welcome, WK = X.PROMO.weekend, BO = X.BOOSTCFG || X.DEFBOOST;
      var T = function (k, t) { return X.btnLink(k, t); };
      var Q = [
        ["Account", [
          ["How do I sign up?", "Tap <b>Sign up</b>, enter your name, your M-Pesa phone number and a password of 6 to 64 characters, and confirm you are 18 or older. If a friend sent you their link, their promo code is added for you."],
          ["I forgot my password. What do I do?", "On the log-in window choose the forgot-password option and follow the steps. Never share your password. We will never ask for it."],
          ["Can I have more than one account?", "No. You may hold one account, for yourself. Duplicate accounts, or accounts sharing a phone number or payment details, may be closed. See the " + T("terms", "Terms and conditions") + "."]]],
        ["Deposits", [
          ["How do I deposit?", "Open <b>Wallet</b>, tap <b>Deposit</b>, choose M-Pesa, enter the amount and approve the payment on your phone. Your balance updates by itself. If you see <b>Mobile Money</b> (Uganda, Tanzania, Rwanda), choose it instead, enter your number and the amount in your local money, then approve on your phone."],
          ["What are the deposit limits?", "From KES <b>" + X.limN(D.min) + "</b> to KES <b>" + X.limN(D.max) + "</b> each time, and up to KES <b>" + X.limN(D.day) + "</b> in any 24 hours."],
          ["My deposit has not arrived.", "Wait 1 to 2 minutes. The page keeps checking by itself. If M-Pesa took your money and it still has not arrived, open live chat, tap <b>Talk to a human</b> and send your M-Pesa code."]]],
        ["Withdrawals", [
          ["How do I withdraw?", "Open <b>Wallet</b>, tap <b>Withdraw</b>, enter the amount and submit. Once your withdrawal is processed, the cash arrives in your M-Pesa. If you are in Uganda, Tanzania or Rwanda, choose <b>Mobile Money</b> on the Withdraw tab: you send it to your account number or a number you have deposited from with Mobile Money, and it arrives in your local currency (UGX, TZS or RWF)."],
          ["What are the withdrawal limits and fees?", "The minimum is KES <b>" + X.limN(W.min) + "</b> and the maximum is KES <b>" + X.limN(W.max) + "</b> per request. For larger M-Pesa account amounts, up to KES <b>" + X.limN(W.high) + "</b>, we contact you to arrange a direct transfer by your preferred method. Mobile Money withdrawals in Uganda, Tanzania and Rwanda are paid in one payment, up to KES " + X.limN(W.max) + " per request. Withdrawals are free: we pay the 5% withholding levy for you."],
          ["Why can I not withdraw?", "Check these: your balance is at least KES " + X.limN(W.min) + "; for M-Pesa, your account number is a +254 number (for Mobile Money in Uganda, Tanzania or Rwanda, you are paying to your account number or to a number you have deposited from); and you have no welcome, referral or Saturday bonus balance, because those lock withdrawals (use it, let it expire, or forfeit it in the Bonuses tab). The KES 1,000 sign-up bonus does not lock them. Also check that the money you are withdrawing is not a deposit you have not staked yet: see the next question."],
          ["Why is my deposit locked for withdrawal?", "Money you deposit, and money another player sends you, must be staked once before it can be withdrawn. Stake it on sports bets (total odds 1.5 or more) or jackpots; virtual football counts in full; Aviator and casino games count half, and bets placed with bonus money do not count. Your wallet shows how much is still to stake and how much you can withdraw now. Winnings are never locked: only deposit money is."],
          ["How do I follow my withdrawal?", "In <b>Wallet &rsaquo; Withdraw</b> each request moves through four steps: Submitted, In process, Verified and Sent. A rejected request is returned to your wallet."],
          ["Which number is paid?", "Only the M-Pesa number registered on your account. Deposit from a number in your own name."]]],
        ["Sending money", [
          ["How do I send money to another player?", "Open <b>Wallet</b>, tap <b>Send funds</b> and type their phone number. Their name appears if they can receive. Enter the amount and your password, check the summary and send. You can only send to registered 247Bet members. Holding a bonus does not stop you sending your cash."],
          ["What does it cost and how much can I send?", "Sending is free. Each transfer is KES 100 to KES 100,000, up to KES 100,000 a day."],
          ["Why has my transfer not arrived?", "Our team reviews each transfer first. Check its status under <b>Send funds</b>: while it says Pending approval you can cancel it. If it is rejected, the full amount returns to your wallet and the reason is in your Inbox. A request not reviewed within 48 hours is cancelled and returned in full."],
          ["Why can I not send money right now?", "The screen tells you why. You need one M-Pesa deposit of KES 100 or more, deposit money must be staked once, and you cannot send during a self-exclusion break. If the message says sending is not available on your account, contact support."],
          ["Can I reverse a transfer?", "Not once it is approved. Before that, you can cancel it and get the full amount back."]]],
        ["Betting", [
          ["How do I place a bet?", "Tap the odds you want to add them to your bet slip, enter your stake and confirm. Every bet gets its own Bet ID, shown in <b>My bets</b>."],
          ["What are the stake and payout limits?", "Stakes run from KES <b>" + X.limN(B.minStake) + "</b> to KES <b>" + X.limN(B.maxStake) + "</b> per bet, and winnings are capped at KES <b>" + X.limN(B.maxPayoutSingle) + "</b> on a single bet and KES <b>" + X.limN(B.maxPayoutMulti) + "</b> on a multi bet."],
          ["How do shared betslip codes work?", "Every shared slip has a short code and a link. Open the link, or choose <b>Betslip code</b> from the menu (or tap the empty slip) and paste the code or the whole link. Codes come from friends using <b>Share &amp; Earn</b>, from 247Bet promotions and from our partners. A friend's slip shows its picks, and you choose your own stake. A promotion or partner slip shows its stake (or minimum stake) and total odds, and the picks are revealed once your bet is placed. A shared slip closes when its first match starts or when it expires, and nothing is charged until you confirm."],
          ["How many selections can I add?", "Up to <b>" + B.legs + "</b> selections in one bet."],
          ["When is my bet settled?", "Bets are settled automatically after the match ends, usually within minutes, on official results from our data sources."],
          ["What happens if a match is postponed?", "If a match is postponed, abandoned or not played within a reasonable time, bets on it are void and the stake is returned, unless the outcome is already certain."]]],
        ["Bonuses", [
          ].concat((X.PROMO.reg2 && X.PROMO.reg2.on) ? [
          ["What is the KES 1,000 sign-up bonus?", "Free for new accounts, no deposit needed (one per phone number and device; checked at sign-up and again when you place your first bonus bet; a limited number of first bets each day). <b>Bet 1:</b> the whole bonus on exactly 2 virtual matches, each 2.00 or higher, total odds 10.00 or less. <b>Bet 2</b>, only if bet 1 wins: all those winnings on 2 virtual matches, each 1.50 or higher, total odds 5.00 or less. Both within 7 days. Bet 2 winnings are paid to cash, up to KES " + X.k0(X.PROMO.reg2.cap) + ". The bonus stake is not paid back. Full rules are in the " + T("bonus", "bonus terms") + "."],
          ["What if a match in my sign-up bonus bet is voided?", "If no other pick on the slip has lost, the stake returns and you place that bet again within the 7 days. If another pick has lost, the bonus ends."]] : [], [
          ["What is the welcome bonus?", "<b>" + WL.pct + "%</b> on your first deposit, from a deposit of KES " + X.k0(WL.min) + ", up to a bonus of KES " + X.k0(WL.max) + ". It is added as one bonus and expires after " + WL.days + " days. To use it: pick 5 or more matches, every match at odds of 2.0 or higher, at least 1 of them a virtual match (not in-play), stake KES 50 or more and switch on Use bonus on the bet slip. Full rules are in the " + T("bonus", "bonus terms") + "."],
          ["What is the Saturday bonus?", "<b>" + WK.pct + "%</b> on your first deposit of the Saturday (East Africa time), from KES " + X.k0(WK.min) + ", up to KES " + X.k0(WK.max) + ". It expires after " + WK.days + " days. Everyone also gets an inbox message about it every Saturday."],
          ["How do I use my bonus?", "Switch on <b>Use bonus</b> on a bet slip that meets the bonus rule. A bonus bet is paid fully from bonus. If it wins, you receive the winnings in cash. You can forfeit unused bonus at any time. We never remove your own deposit."],
          ["What is the multibet boost?", "Build a slip of 3 or more picks, each at odds of " + BO.minOdds.toFixed(2) + " or higher, and if the whole slip wins you get a boost on your winnings. The more qualifying picks, the bigger the boost."]])],
        ["Jackpots", [
          ["How do jackpots work?", "Pick the result of each listed match while the jackpot is open. The top prize is shown on the jackpot page. If several players get every pick right they share it equally."],
          ["How many entries can I place?", "Up to <b>" + X.LIM.jp.maxEntries + "</b> entries in one jackpot."]]],
        ["Crash game", [
          ["How do the crash games work?", "A multiplier climbs from 1.00x. Cash out before it crashes to win your stake times the multiplier. If it crashes first, the stake is lost. A round can end at any moment, so decide your cash-out target before you play."],
          ["What are the stake limits and where are they available?", "Stakes run from KES <b>" + X.limN(G.minStake) + "</b> to KES <b>" + X.limN(G.maxStake) + "</b> per round. " + (X.SMG.live ? "Save My Girl is open now. Other casino games depend on your country." : "Availability of Aviator and casino games depends on your country.")]]],
        ["Affiliates", [
          ["How do I invite a friend?", "Share your link or code from your account. When your friend makes a first deposit of KES " + X.limN(R.minDeposit) + " or more, you get a KES " + X.limN(R.reward) + " bonus, for up to " + R.max + " friends."],
          ["How do I become an affiliate?", "Open <b>247Bet Partners</b> from the menu and apply. We approve every affiliate. Revenue share starts at 25% and can grow to 45%, virtual football included, and earnings are paid every Tuesday into your player wallet. Read the " + T("affiliates", "affiliate terms") + "."]]],
        ["Safety", [
          ["How do I set a deposit limit?", "Open <b>Account &rsaquo; Safer play</b>, enter the most you want to deposit in any 24 hours and confirm. It starts at once. You can lower it later, but only support can raise it."],
          ["How do I stay in control?", "You can set a daily deposit limit or self-exclude at any time under <b>Account &rsaquo; Safer play</b>. Read our " + T("rg", "responsible gambling policy") + " for free help lines. 247Bet is for adults aged 18 and over."],
          ["How do I contact support?", "Open live chat from the menu and tap <b>Talk to a human</b>, or see our " + T("complaints", "complaints procedure") + " if something went wrong."]]]
      ];
      var h = '<div class="faq"><p class="upd">Quick answers. Numbers on this page come from the same settings the site uses.</p><input id="faqQ" class="faq-q" type="search" placeholder="Search questions" aria-label="Search questions" autocomplete="off">';
      h += '<h3 data-g="limits">Limits at a glance</h3>' + X.limTable();
      Q.forEach(function (g, gi) {
        h += '<h3 data-g="' + gi + '">' + g[0] + "</h3>" + g[1].map(function (x) { return '<details data-g="' + gi + '"><summary>' + x[0] + "</summary><div>" + x[1] + "</div></details>"; }).join("");
      });
      h += '<p class="faq-none" id="faqNone" hidden>No question matches. Try another word, or ask in live chat.</p></div>';
      return { title: "Frequently asked questions", html: h };
    },

    terms: function () {
      var op = X.LIC.operator ? X.esc(X.LIC.operator) : "the operator of 247Bet", reg = X.LIC.regulator ? X.esc(X.LIC.regulator) : "the regulator that licenses us";
      return { title: "Terms and conditions", html: [
        '<p class="upd">Please read these terms before you sign up. By creating an account or placing a bet you accept them.</p>',
        "<h3>1. About these terms</h3><p>247Bet is operated by " + op + " (\"we\", \"us\"). These terms form a binding agreement between you and us, together with our " + X.btnLink("bonus", "bonus terms") + ", " + X.btnLink("rg", "responsible gambling policy") + ", " + X.btnLink("privacy", "privacy notice") + " and " + X.btnLink("complaints", "complaints procedure") + ". If they conflict, the bonus terms apply to bonuses and these terms apply to everything else.</p>",
        "<h3>2. Eligibility and registration</h3><ul><li>You must be 18 or older and legally allowed to gamble where you live. Betting by anyone under 18 is an offence, and any bets and winnings of an underage account are void.</li><li>You may hold one account only, for yourself. Duplicate accounts, or accounts sharing a phone number or payment details, may be closed.</li><li>The information you give must be true and complete. We may ask for proof of identity, age or the source of your funds at any time, and may restrict the account until you provide it.</li></ul>",
        "<h3>3. Your account and security</h3><ul><li>Keep your password private. You are responsible for all activity on your account unless you tell us promptly that it has been compromised.</li><li>We may lock or suspend an account after repeated failed log-ins or if we suspect unauthorised use.</li><li>Accounts are personal and cannot be sold, transferred or lent to anyone else.</li></ul>",
        "<h3>4. Deposits and withdrawals</h3><ul><li>Deposits are made in Kenyan shillings by M-Pesa and are credited once the payment is confirmed. Charges made by your mobile provider are your responsibility.</li><li>Pay only from a number registered in your own name. Once a withdrawal is processed, the cash is sent to the M-Pesa number registered on your account. The limits in the table below apply.</li><li>For amounts above the per-request M-Pesa maximum, and up to the large-payout limit in the table below, our team contacts you to arrange a direct transfer by your preferred method. There is no charge for this.</li><li>Withdrawals are not available while you hold welcome, referral or Saturday bonus balance (see the bonus terms). The KES 1,000 sign-up, free registration, predictor and share bonuses do not lock them.</li><li>Money you deposit, and money you receive from another player, must be staked once (1x) before it can be withdrawn. Sports bets count when the total odds are 1.5 or more, jackpot entries count in full, virtual football counts in full, and Aviator and casino games count at half. Bets placed with bonus money do not count. Winnings can be withdrawn at any time.</li><li>We may delay or refuse a payment, and hold funds, where we need to carry out checks or the law requires it.</li></ul>",
        X.limTable(),
        "<h3>4A. Sending money to another player</h3><p>This applies when <b>Send funds</b> is shown in your Wallet.</p><ul><li>You can send only to a registered 247Bet member. Both accounts must be Kenyan shilling accounts with a +254 number.</li><li>Each transfer is KES 100 to KES 100,000, in whole shillings. You can send up to KES 100,000 a day, and a player can receive up to KES 100,000 a day. Days run on East Africa time. You can have more than one request waiting.</li><li>Sending is free. If you send KES 1,000, the other player receives KES 1,000. Deposited money must be staked once before it can be sent or withdrawn.</li><li>Before your first transfer you need a successful M-Pesa deposit of KES 100 or more. You can send only cash that you could withdraw now: not bonus money, and not money still to be staked. A bonus that locks withdrawals does not stop you sending cash.</li><li>You confirm each request with your password. The money is held at once, and our team reviews the request before it reaches the other player. Review time can vary.</li><li>You can cancel while a request is waiting. A request still waiting after 48 hours is cancelled automatically. A cancelled or rejected transfer is returned to you in full, with no fee.</li><li>We may stop an account from sending money while its other services stay open. <b>An approved transfer cannot be reversed by you</b>, so send only to someone you know.</li><li>We refuse or reject transfers to yourself, to or from a suspended or self-excluded account, between test and real accounts, where the receiver's own deposit limit would be passed, and where we suspect fraud, money laundering or another breach of these terms. Transfers between accounts that have used the same device are checked before approval.</li><li>Money received must be staked once before it can be withdrawn, in the same way as a deposit (see section 4).</li></ul>",
        "<h3>5. Betting rules</h3><ul><li>A bet is accepted only when you confirm your slip and we show it in My bets. It is placed at the odds on the slip. If the odds change or a selection is withdrawn before you confirm, the slip is not accepted.</li><li>Each slip has a minimum stake of " + X.kes(X.LIM.bet.minStake) + " and a maximum of " + X.kes(X.LIM.bet.maxStake) + ". Winnings on a single bet are capped at " + X.kes(X.LIM.bet.maxPayout) + ".</li><li>Bets are settled on official results from our data sources. Unless stated otherwise, markets cover normal time only, plus stoppage time.</li><li>If a match is postponed, abandoned or not played within a reasonable time, bets on it are void and the stake is returned, unless the outcome is already certain.</li><li>We may correct or void a bet placed at obviously wrong odds, or after the outcome was known or an event had started.</li><li>Our records are final in a dispute unless shown to be wrong.</li></ul>",
        "<h3>6. Fair play and prohibited conduct</h3><p>You must not use more than one account, collude with others, use bots or automated tools, exploit errors, hedge or match bets to abuse offers, or use the service for money laundering or any unlawful purpose. We may void bets, withhold winnings, withdraw bonuses and close the account where this happens. We may report suspicious activity to the authorities as the law requires.</p>",
        "<h3>7. Responsible gambling</h3><p>You can set a daily deposit limit or self-exclude at any time under Account &rsaquo; Safer play. Limits and exclusions are enforced by our servers, not only on your screen. We may also exclude or restrict an account where we think play may be harmful. Free help is listed in our " + X.btnLink("rg", "responsible gambling policy") + ".</p>",
        "<h3>8. Our responsibility</h3><p>We provide the service with reasonable care and do not guarantee it will always be available or error free. Bets affected by a technical fault, error or manifest mistake may be void. We are not liable for indirect or consequential loss, or for losses from your device, network or mobile provider. Nothing in these terms limits liability that cannot be limited by law, and your statutory rights are unaffected.</p>",
        "<h3>9. Suspension and closure</h3><p>You may close your account at any time by contacting us, and we will return any balance that belongs to you after checks. We may suspend or close an account for breach of these terms, for legal or regulatory reasons, or to protect other players. Funds obtained through breach or unlawful activity may be withheld.</p>",
        "<h3>10. Changes</h3><p>We may update these terms. Material changes are shown on the site before they apply, and continued use after that means you accept them.</p><p>Last updated: 26 December 2026. Virtual football now counts in full toward staking a deposit. Sending money no longer has a daily request count, a one-request limit, a password-change pause, a bonus block or a same-device block. Earlier changes: Raised the largest transfer to KES 100,000. Added automatic return of transfers not reviewed within 48 hours. Added sending money to another player (section 4A). The minimum odds on bonus slips are now 2.0; bonuses given before the change keep their earlier minimum."+((X.PROMO.reg2 && X.PROMO.reg2.on) ? " Bet 2 of the KES 1,000 sign-up bonus is the exception: each match needs 1.50 or higher." : "")+"</p>",
        "<h3>11. Complaints and governing law</h3><p>If something goes wrong, follow our " + X.btnLink("complaints", "complaints procedure") + ". These terms are governed by the laws of Kenya, and the courts of Kenya have jurisdiction, subject to any right you have to go to " + reg + ".</p>",
        "<h3>12. Contact</h3><p>" + (X.MAIL ? "Write to us at " + X.mailLink("247Bet enquiry") + "." : "Contact details are shown on this site.") + "</p>"
      ].join("") };
    },

    privacy: function () {
      var op = X.LIC.operator ? X.esc(X.LIC.operator) : "the operator of 247Bet";
      return { title: "Privacy notice", html: [
        '<p class="upd">This notice explains how ' + op + ' (\"we\") handles your personal data under Kenya&rsquo;s Data Protection Act, 2019.</p>',
        "<h3>What we collect</h3><ul><li><b>Account details:</b> name, phone number, account number, currency and a password stored only in hashed form.</li><li><b>Activity:</b> bets, deposits, withdrawals, bonuses, messages and log-in times.</li><li><b>Device and technical data:</b> a device identifier, IP address and browser type, used for security and to stop duplicate accounts and bonus abuse.</li><li><b>Payment references:</b> M-Pesa receipts and amounts. We never see your M-Pesa PIN.</li></ul>",
        "<h3>Sending money between players</h3><p>We record who sent and received each transfer, their phone numbers, the amount, fee, status, time and any reason for rejection, and we check device and account activity before approving it. A logged-in member who enters your phone number in <b>Send funds</b> sees your first name and the initials of your other names, so they can confirm they have the right person. When a transfer is approved, each of you is shown the other&rsquo;s name in the same short form.</p>",
        "<h3>Why we use it</h3><ul><li>To run your account and process bets and payments (contract).</li><li>To check age and identity, prevent fraud and money laundering, and meet legal duties (legal obligation).</li><li>To keep the service secure, fix problems and protect players (legitimate interests).</li><li>To contact you about your account, and about offers only where you have agreed.</li></ul>",
        "<h3>Who we share it with</h3><p>Only as needed: our payment provider and mobile money network to process payments, cloud hosting and infrastructure providers that run the service, professional advisers, and regulators, courts or law enforcement where the law requires. We do not sell your data. Our odds suppliers do not receive your personal data.</p>",
        "<h3>How long we keep it</h3><p>We keep your data while your account is open and afterwards for as long as the law requires for financial, anti-money-laundering and regulatory records. After that it is deleted or anonymised.</p>",
        "<h3>Your rights</h3><p>You may ask to see, correct or delete your data, object to or restrict its use, and withdraw consent you have given. Some data must be kept by law, and we will explain if so. Contact us" + (X.MAIL ? " at " + X.mailLink("Privacy request") : "") + ". If you are not satisfied, you may complain to the Office of the Data Protection Commissioner in Kenya.</p>",
        "<h3>Storage on your device and fonts</h3><p>We store your log-in session, a device identifier and any promo code on your device so the site works and stays secure. We do not use advertising cookies. Fonts are loaded from Google Fonts, which may receive your IP address.</p>",
        "<h3>Security and age</h3><p>We use access controls, hashing and encrypted connections, but no system is perfectly secure, so keep your password private. The service is for adults only, and we delete the data of anyone we find to be under 18.</p>"
      ].join("") };
    },

    protection: function () {
      return {
        title: "Player protection",
        html: [
          "<p>Player protection means looking after your money, your data and your wellbeing. This is what we do.</p>",
          '<div class="cards">',
          "<div><b>Your account</b><span>By signing up you confirm you are 18 or older, and we may ask for proof of age at any time. Repeated wrong passwords temporarily lock the account. Never share your password; we will never ask for it.</span></div>",
          "<div><b>Your money</b><span>Deposits are made with M-Pesa and credited only once the payment is confirmed. Withdrawals are sent to your registered M-Pesa number. Every deposit, bet, win and withdrawal appears in your account history. Bonus money cannot be withdrawn directly; only the winnings of a winning bonus bet become cash. Money you deposit must be staked once before it can be withdrawn; winnings can be withdrawn at any time.</span></div>",
          "<div><b>Fair betting</b><span>Bets are accepted only at the odds on your slip. If the odds change or a selection is withdrawn before you confirm, the bet is declined and you are asked to review your slip.</span></div>",
          "<div><b>Your wellbeing</b><span>Set a daily deposit limit or self-exclude from <b>Account &rsaquo; Safer play</b> at any time. Our servers enforce both. See our " + X.btnLink("rg", "responsible gambling policy") + ".</span></div>",
          "<div><b>Your data</b><span>We collect only what we need to run your account, check your age and process payments.</span></div></div>",
          "<h3>Spot something wrong?</h3>",
          "<p>If you see activity you do not recognise, change your password and contact us straight away" + (X.MAIL ? ": " + X.mailLink("Suspicious account activity") : "") + ". If you have a problem with a bet or a payment, follow our " + X.btnLink("complaints", "complaints procedure") + ".</p>"
        ].join("")
      };
    },

    complaints: function () {
      var reg = X.LIC.regulator ? X.esc(X.LIC.regulator) : "the regulator that licenses us";
      return {
        title: "Complaints & procedures",
        html: [
          "<p>We want to put things right. If you are unhappy with how a bet was settled, a payment, or how you were treated, follow these steps.</p>",
          '<div class="cards">',
          "<div><b>1. Contact support</b><span>Tell us what happened. We will acknowledge within 24 hours and aim to resolve it within 5 working days.</span></div>",
          "<div><b>2. Ask for a review</b><span>If you are not happy with the answer, ask for a review by our complaints manager within 14 days. You will get a written final decision, with reasons, within 14 days.</span></div>",
          "<div><b>3. Take it further</b><span>If it is still unresolved, you may refer your complaint to " + reg + ".</span></div></div>",
          "<h3>What to include</h3><ul>",
          "<li>The phone number on your account.</li>",
          "<li>The bet or transaction ID, plus the date, time and amount.</li>",
          "<li>What happened and what you expected to happen.</li>",
          "<li>Screenshots or M-Pesa messages, if you have them.</li></ul>",
          "<h3>Good to know</h3><ul>",
          "<li>Please raise a complaint within 90 days so the records are still available.</li>",
          "<li>Every complaint is logged and looked at by someone who was not involved in the original decision.</li>",
          "<li>Complaining never affects your account or your right to keep playing.</li></ul>",
          X.MAIL ? "<p><b>Contact:</b> " + X.mailLink("Complaint", X.MAIL) + "</p>" : "",
          "<p>Related: " + X.btnLink("protection", "Player protection") + " &middot; " + X.btnLink("rg", "Responsible gambling") + "</p>"
        ].join("")
      };
    },

    affiliates: function () {
      var ill = '<svg class="aff-ill" viewBox="0 0 96 96" aria-hidden="true"><rect x="22" y="8" width="52" height="80" rx="10" fill="rgba(255,255,255,.06)" stroke="rgba(79,243,44,.55)" stroke-width="2"/><rect x="40" y="13" width="16" height="3" rx="1.5" fill="rgba(79,243,44,.5)"/><rect x="31" y="58" width="9" height="20" rx="2" fill="rgba(79,243,44,.45)"/><rect x="44" y="46" width="9" height="32" rx="2" fill="rgba(79,243,44,.7)"/><rect x="57" y="32" width="9" height="46" rx="2" fill="#4ff32c"/><path d="M31 44L47 33L56 38L68 24" fill="none" stroke="#ffd166" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="78" cy="20" r="12" fill="#ffd166"/><text x="78" y="25" text-anchor="middle" font-size="14" font-weight="800" fill="#4a3300" font-family="sans-serif">%</text></svg>';
      var acc = function (t, inner) { return '<details class="aff-acc" open><summary>' + t + '</summary><div>' + inner + '</div></details>'; };
      return {
        title: "247Bet Partners",
        html: [
          '<div class="aff-h"><span class="aff-eb">The Official 247Bet Affiliate Program</span><div class="aff-row"><div class="aff-big"><small>Earn up to</small><b>45%</b></div>' + ill + '</div><p class="aff-sub">revenue share on every player you bring to 247Bet, for as long as they play.</p><div class="aff-chips"><span>Free to join</span><span>Paid every Tuesday</span><span>Players stay yours</span></div></div>',
          X.affCta(),
          '<p>247Bet Partners is the direct affiliate program for the 247Bet sportsbook and casino, paying revenue share from 25% (up to 45%), with hybrid (revenue share + CPA) deals on request, paid every Tuesday after approval, with a minimum payout from KES 1,500.</p>',
          '<p class="aff-for">For tipsters, content creators, community admins and website owners. Joining is free and every affiliate is approved by us.</p>',
          '<div class="aff-3"><div><b>25% to 45%</b><span>Grows with your active players</span></div><div><b>Tuesdays</b><span>Paid into your wallet</span></div><div><b>Yours to keep</b><span>No expiry on your players</span></div></div>',
          '<h3>How it works</h3>',
          '<ol class="aff-steps"><li><b>Apply</b><span>Register a player account, tell us about your audience and sign the agreement.</span></li><li><b>Share</b><span>Use your link, promo code, QR code and banners, with a campaign link for each video, group or page.</span></li><li><b>Bring players</b><span>Everyone who signs up through your link or code is attributed to you.</span></li><li><b>Get paid</b><span>Approved earnings reach your wallet every Tuesday, then you withdraw under the usual rules.</span></li></ol>',
          '<h3>Learn more</h3>',
          acc("Rates and weekly payouts", X.affSummary()),
          acc("Earnings calculator", X.affCalc()),
          acc("Commission models", "<ul><li><b>Revenue share:</b> a percentage of net revenue from the players you refer, on sports bets, jackpots, Aviator and casino games and virtual football.</li><li><b>CPA:</b> a fixed fee for each qualifying new player, available on request.</li><li><b>Hybrid:</b> a smaller CPA plus a revenue share, available on request.</li></ul><p>Your dashboard shows clicks, sign-ups, first deposits, conversion rate, active players, earnings per click, net revenue and commission earned.</p>"),
          acc("Held earnings: targets and extra", "<p>Approved affiliates can tap <b>Set a goal and unlock earnings</b> on their dashboard. Enter how much you want to earn and in how many days; we show the registrations, deposits and stakes needed. The goal is an estimate that includes your commission, paid under the normal weekly rules, plus a held bonus paid only after every target is met and we approve. Targets count new players who register under your code within the dates. Extra is added only if depositors, deposits and stakes all beat their targets (grants made under version 2.0 keep their old rule). A request is not a promise of payment. You may revoke a goal before its targets are met. This does not affect your commission.</p><ul><li>We set aside the held bonus with targets and dates. It is not in your wallet yet.</li><li>Meet every target in time and, once we approve, it unlocks to your player wallet and can be withdrawn.</li><li><b>Beat your targets and we add more, automatically:</b> beat your depositor, deposit and stake targets and the amount rises by the smallest of the three percentages.</li><li>Before release, we may cancel or pay less only if we detect a scam, fraud or a breach of the agreement.</li></ul>"),
          acc("Questions and answers", X.affFaq()),
          acc("Rules for partners", "<ul><li>Promote only to adults aged 18 and over. Never target minors or people on a break.</li><li>No misleading claims such as guaranteed wins or risk-free betting.</li><li>Make it clear that content is advertising, and show 18+ and a responsible gambling message.</li><li>No fake sign-ups or self-referrals. We may withhold commission for breaches.</li></ul>"),
          acc("Full agreement", X.affContract()),
          (X.MAIL ? '<p class="aff-for"><b>Questions?</b> ' + X.mailLink("Affiliate program interest", "Email us") + " with your website or channel.</p>" : ""),
          X.affTg()
        ].join("")
      };
    }
  }); };
