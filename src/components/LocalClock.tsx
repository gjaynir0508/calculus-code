import React, { useEffect, useState } from "react";

export function LocalClock() {
	const [label, setLabel] = useState<string>("IST");

	useEffect(() => {
		const update = () => {
			const now = new Date();
			const istTime = new Intl.DateTimeFormat("en-IN", {
				timeZone: "Asia/Kolkata",
				hour: "2-digit",
				minute: "2-digit",
				hour12: true,
			})
				.format(now)
				.toUpperCase();

			// Compare viewer's local offset vs IST (+330 mins)
			const viewerOffsetEast = -now.getTimezoneOffset();
			const diffMins = 330 - viewerOffsetEast;
			let diffText = "same time";
			if (diffMins !== 0) {
				const abs = Math.abs(diffMins);
				const h = Math.floor(abs / 60);
				const m = abs % 60;
				const span = m === 0 ? `${h}h` : `${h}h ${m}m`;
				diffText = diffMins > 0 ? `${span} ahead` : `${span} behind`;
			}

			setLabel(`${istTime} IST // ${diffText}`);
		};

		update();
		const id = window.setInterval(update, 30_000);
		return () => window.clearInterval(id);
	}, []);

	return <span className="font-mono text-xs text-muted-foreground">{label}</span>;
}
