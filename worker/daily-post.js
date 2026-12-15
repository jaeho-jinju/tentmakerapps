// 매일 글 워크플로(.github/workflows/daily-post.yml)를 제시간에 실행한다. 시간은 wrangler.jsonc의 crons다.
// GitHub 예약은 몇 시간에서 반나절까지 늦어서 이쪽이 먼저 부르고, GitHub 예약은 예비로 둔다.
const DISPATCH =
  "https://api.github.com/repos/jaeho-jinju/tentmakerapps/actions/workflows/daily-post.yml/dispatches";

export default {
  async scheduled(event, env) {
    const res = await fetch(DISPATCH, {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        "User-Agent": "daily-post-cron", // GitHub API는 User-Agent가 없으면 거절한다
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({ ref: "main" }),
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}: ${await res.text()}`);
  },
};
