document.addEventListener('DOMContentLoaded', () => {
    const githubApiUrl = 'https://api.github.com/users/ogiansouza';

    async function fetchGithubProfile() {
        try {
            const response = await fetch(githubApiUrl);

            if (!response.ok) {
                throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();

            document.querySelector('.profile-avatar').src = data.avatar_url;
            document.querySelector('.profile-name').innerHTML = data.name || 'Nome não encontrado';
            document.querySelector('.profile-username').innerHTML = `@${data.login}`;
            document.querySelector('.profile-link').href = data.html_url;
            document.querySelector('.profile-repos span').innerHTML = data.public_repos;
            document.querySelector('.profile-followers span').innerHTML = data.followers;
            document.querySelector('.profile-following span').innerHTML = data.following;

        } catch (error) {
            console.error('Houve um problema ao buscar os dados do GitHub:', error);

            document.querySelector('.profile-name').innerHTML = 'Erro ao carregar o perfil 😢';
            document.querySelector('.profile-username').innerHTML = 'Verifique sua conexão ou tente novamente.';
            document.querySelector('.profile-avatar').src = 'https://via.placeholder.com/180x180?text=Erro';
            document.querySelector('.profile-repos span').innerHTML = '—';
            document.querySelector('.profile-followers span').innerHTML = '—';
            document.querySelector('.profile-following span').innerHTML = '—';
        }
    }

    fetchGithubProfile();
});