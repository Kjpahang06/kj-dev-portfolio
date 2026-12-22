import adapter from '@sveltejs/adapter-static';

export default {
  kit: {
    prerender: {
      // Vercel's image optimizer only exists once deployed
      handleHttpError: ({ path, message }) => { if (!path.startsWith('/_vercel/image')) throw new Error(message); }
    }, adapter: adapter() }
};
