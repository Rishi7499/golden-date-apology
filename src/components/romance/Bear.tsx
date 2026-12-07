export function Bear() {
  return (
    <div className="bear-scene">
      <span className="bear-spark spark-one">✧</span><span className="bear-spark spark-two">✦</span>
      <svg className="pleading-bear" viewBox="0 0 280 250" role="img" aria-label="A blushing little bear holding a pink heart">
        <defs>
          <radialGradient id="fur"><stop className="fur-light" offset="0"/><stop className="fur-dark" offset="1"/></radialGradient>
          <linearGradient id="love" x2="1" y2="1"><stop className="heart-light"/><stop className="heart-dark" offset="1"/></linearGradient>
        </defs>
        <ellipse className="bear-shadow" cx="140" cy="231" rx="71" ry="9"/>
        <ellipse fill="url(#fur)" cx="140" cy="177" rx="60" ry="54"/>
        <ellipse fill="url(#fur)" cx="91" cy="213" rx="28" ry="20" transform="rotate(-15 91 213)"/>
        <ellipse fill="url(#fur)" cx="189" cy="213" rx="28" ry="20" transform="rotate(15 189 213)"/>
        <circle fill="url(#fur)" cx="77" cy="56" r="29"/><circle fill="url(#fur)" cx="203" cy="56" r="29"/>
        <circle className="bear-inner" cx="77" cy="56" r="17"/><circle className="bear-inner" cx="203" cy="56" r="17"/>
        <ellipse fill="url(#fur)" cx="140" cy="102" rx="80" ry="69"/>
        <ellipse className="bear-muzzle" cx="140" cy="128" rx="35" ry="25"/>
        <g className="bear-eyes"><ellipse className="bear-ink" cx="109" cy="102" rx="10" ry="15"/><ellipse className="bear-ink" cx="171" cy="102" rx="10" ry="15"/>
        <circle className="bear-shine" cx="106" cy="97" r="4"/><circle className="bear-shine" cx="168" cy="97" r="4"/><circle className="bear-shine" cx="112" cy="108" r="2"/><circle className="bear-shine" cx="174" cy="108" r="2"/></g>
        <path className="bear-brow" d="M96 80 Q106 74 115 78 M165 78 Q176 74 185 80"/>
        <ellipse className="bear-blush" cx="89" cy="123" rx="14" ry="8"/><ellipse className="bear-blush" cx="191" cy="123" rx="14" ry="8"/>
        <path className="bear-ink" d="M133 119 Q140 115 147 119 Q147 126 140 129 Q133 126 133 119"/>
        <path className="bear-mouth" d="M140 128 V133 M129 136 Q140 144 151 136"/>
        <path className="held-heart" fill="url(#love)" d="M140 211 C126 199 98 182 102 166 C106 149 128 149 140 164 C152 149 174 149 178 166 C182 182 154 199 140 211"/>
        <ellipse fill="url(#fur)" cx="101" cy="179" rx="15" ry="21" transform="rotate(-30 101 179)"/><ellipse fill="url(#fur)" cx="179" cy="179" rx="15" ry="21" transform="rotate(30 179 179)"/>
      </svg>
      <span className="bear-caption">a tiny bear. a very big sorry.</span>
    </div>
  );
}