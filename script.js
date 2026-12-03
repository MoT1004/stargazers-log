async function renderStarredList() {
  const list = document.getElementById('starred-list');

  try {
    const response = await fetch('events.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const events = await response.json();
    events.sort((a, b) => new Date(b.starred_at) - new Date(a.starred_at));

    for (const event of events) {
      const item = document.createElement('li');

      const link = document.createElement('a');
      link.href = event.url;
      link.textContent = event.repository;

      const description = document.createElement('p');
      description.className = 'description';
      description.textContent = event.description;

      const starredAt = document.createElement('time');
      starredAt.className = 'starred-at';
      starredAt.dateTime = event.starred_at;
      starredAt.textContent = new Date(event.starred_at).toLocaleDateString();

      item.append(link, description, starredAt);
      list.append(item);
    }
  } catch (error) {
    console.error('Failed to load starred repositories:', error);
    const item = document.createElement('li');
    item.textContent = 'Could not load starred repositories.';
    list.append(item);
  }
}

renderStarredList();
