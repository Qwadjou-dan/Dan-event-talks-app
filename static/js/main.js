document.addEventListener('DOMContentLoaded', () => {
    const refreshBtn = document.getElementById('refresh-btn');
    const loader = document.getElementById('loader');
    const notesContainer = document.getElementById('notes-container');
    const errorContainer = document.getElementById('error-message');
    const errorText = document.getElementById('error-text');

    // Initial fetch
    fetchNotes();

    // Event listeners
    refreshBtn.addEventListener('click', fetchNotes);

    async function fetchNotes() {
        // UI updates
        refreshBtn.classList.add('spinning');
        refreshBtn.disabled = true;
        
        notesContainer.innerHTML = '';
        errorContainer.classList.add('hidden');
        loader.classList.remove('hidden');

        try {
            const response = await fetch('/api/notes');
            const result = await response.json();

            if (response.ok && result.status === 'success') {
                renderNotes(result.data);
            } else {
                throw new Error(result.message || 'Failed to fetch release notes');
            }
        } catch (error) {
            console.error('Error fetching notes:', error);
            errorText.textContent = error.message;
            errorContainer.classList.remove('hidden');
        } finally {
            loader.classList.add('hidden');
            refreshBtn.classList.remove('spinning');
            refreshBtn.disabled = false;
        }
    }

    function renderNotes(notes) {
        if (!notes || notes.length === 0) {
            notesContainer.innerHTML = '<div class="note-card"><p>No release notes found.</p></div>';
            return;
        }

        notes.forEach(note => {
            const date = new Date(note.published);
            const formattedDate = date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });

            // Clean up content to extract a plain text snippet for the tweet
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = note.content;
            let plainText = tempDiv.textContent || tempDiv.innerText || '';
            // Truncate text for twitter
            if (plainText.length > 150) {
                plainText = plainText.substring(0, 147) + '...';
            }

            const tweetText = encodeURIComponent(`BigQuery Update: ${note.title}\n\n${plainText}\n\nRead more: ${note.link} #BigQuery #GoogleCloud`);
            const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;

            const card = document.createElement('div');
            card.classList.add('note-card');
            
            // Render HTML content safely
            card.innerHTML = `
                <div class="note-header">
                    <h2 class="note-title"><a href="${note.link}" target="_blank" rel="noopener noreferrer">${note.title}</a></h2>
                    <span class="note-date">${formattedDate}</span>
                </div>
                <div class="note-content">
                    ${note.content}
                </div>
                <div class="note-actions">
                    <a href="${tweetUrl}" target="_blank" rel="noopener noreferrer" class="btn-tweet" aria-label="Tweet about this update">
                        <i class="fab fa-twitter"></i> Tweet Update
                    </a>
                </div>
            `;
            
            notesContainer.appendChild(card);
        });
        
        // Add staggered entrance animation to cards
        const cards = document.querySelectorAll('.note-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
});
