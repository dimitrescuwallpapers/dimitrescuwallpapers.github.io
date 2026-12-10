const repositoryTrees = new Map();

async function fetchTree(repository) {
  const url = `https://api.github.com/repos/${repository}/git/trees/HEAD?recursive=1`;
  const token = process.env.GITHUB_TOKEN;
  let response = await fetch(url, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);

  if (token && [401, 403, 404].includes(response.status)) {
    response = await fetch(url);
  }
  if (!response.ok) {
    throw new Error(`Could not load the wallpaper repository ${repository} (HTTP ${response.status}).`);
  }

  const { tree, truncated, sha } = await response.json();
  if (truncated || !Array.isArray(tree) || !sha) {
    throw new Error(`GitHub returned an incomplete wallpaper listing for ${repository}.`);
  }
  return { tree, sha };
}

export async function getWallpaperImages(contentsUrl) {
  const [, , owner, name, , ...segments] = new URL(contentsUrl).pathname.split("/");
  const repository = `${owner}/${name}`;
  const folder = segments.map(decodeURIComponent).join("/");
  if (process.env.NODE_ENV === "production" && !repositoryTrees.has(repository)) {
    repositoryTrees.set(repository, fetchTree(repository));
  }
  const { tree, sha } = await (repositoryTrees.get(repository) ?? fetchTree(repository));
  const imagePaths = tree
    .filter(({ type, path }) =>
      type === "blob" &&
      path.split("/").slice(0, -1).join("/") === folder &&
      /\.(jpg|jpeg|png|webp)$/i.test(path)
    )
    .map(({ path }) => path)
    .sort((first, second) => first.localeCompare(second, "en", { numeric: true }));

  if (imagePaths.length === 0) {
    throw new Error(`No wallpapers found in ${repository}/${folder}.`);
  }
  return imagePaths.map((path) =>
    `https://raw.githubusercontent.com/${repository}/${sha}/${path.split("/").map(encodeURIComponent).join("/")}`
  );
}
