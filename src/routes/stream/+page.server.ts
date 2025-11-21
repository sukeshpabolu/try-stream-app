export function load() {
	return {
		eager: 'eager',
		lazy: {
			success: new Promise((resolve) => {
				setTimeout(() => {
					resolve('success');
				}, 5000);
			}),
			fail: new Promise((_, reject) => {
				setTimeout(() => {
					reject(new Error('fail'));
				}, 10000);
			})
		}
	};
}