/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.SITE_URL,
  generateRobotsTxt: true,
  exclude: process.env.SHOW_PROJECTS_PAGE === 'true' ? [] : ['/projects'],
};

module.exports = config;
