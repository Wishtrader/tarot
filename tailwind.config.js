module.exports = {
	theme: {
	extend: {
	perspective: {
		1000: '1000px',
		},
	},
},
plugins: [
	function ({ addUtilities }) {
		addUtilities({
			'.perspective-1000': { perspective: '1000px' },
			});
		},
	],
};