import React, { useEffect, useState } from 'react';
import { Autocomplete, TextField, Button, Card, CardContent, Typography, Grid, MenuItem, Select, FormControl, InputLabel, Chip } from '@mui/material';

const ReadNotesPage = () => {
    const [notes, setNotes] = useState([]);
    const [allTags, setAllTags] = useState([]); // All tags fetched from the backend
    const [usedTags, setUsedTags] = useState([]); // Tags used in at least one note
    const [categories, setCategories] = useState(['All', 'Personal', 'Work', 'Learning', 'Ideas', 'Other']);
    const [selectedTag, setSelectedTag] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const response = await fetch('/api/notes');
                if (!response.ok) throw new Error('Failed to fetch notes');
                const data = await response.json();
                setNotes(data);

                // Aggregate tags used in notes
                const tagsInUse = new Set(data.flatMap(note => note.tags.split(', ')));
                setUsedTags(Array.from(tagsInUse));
            } catch (error) {
                console.error('Error fetching notes:', error);
            }
        };

        const fetchTags = async () => {
            try {
                const response = await fetch('/api/tags');
                if (!response.ok) throw new Error('Failed to fetch tags');
                const data = await response.json();
                setAllTags(data);
            } catch (error) {
                console.error('Error fetching tags:', error);
            }
        };

        fetchNotes();
        fetchTags();
    }, []);

    // Filter for tags that are actually used in notes
    const availableTagsForFilter = allTags.filter(tag => usedTags.includes(tag.tag));

    const filteredNotes = notes.filter(note => {
        // Ignore category filter if 'All' is selected
        return (selectedTag ? note.tags.includes(selectedTag.tag) : true) &&
            (selectedCategory !== 'All' ? note.category === selectedCategory : true);
    });

    return (
        <Grid container spacing={2}>
            <Grid item sx={{ marginBottom: 5 }} xs={12} >
                <Autocomplete
                    options={availableTagsForFilter}
                    getOptionLabel={(option) => option.tag}
                    value={selectedTag}
                    onChange={(event, newValue) => setSelectedTag(newValue)}
                    renderInput={(params) => <TextField {...params} label="Filter by Tag" variant="outlined" />}
                    fullWidth
                />
            </Grid>
            <Grid item sx={{ marginBottom: 5 }} xs={12}>
                <FormControl fullWidth>
                    <InputLabel>Filter by Category</InputLabel>
                    <Select
                        value={selectedCategory}
                        label="Filter by Category"
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        {categories.map(category => (
                            <MenuItem key={category} value={category}>{category}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>
            <Grid item xs={12}>
                {filteredNotes.map((note, index) => (
                    <Grid item xs={12} key={index}>
                        <Card sx={{ marginBottom: 2 }}>
                            <CardContent>
                                <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
                                    {note.title}
                                </Typography>
                                <Typography variant="body1" sx={{ marginBottom: 1 }}>
                                    {note.content}
                                </Typography>
                                <Typography variant="caption" display="block" sx={{ marginBottom: 1 }}>
                                    Category: <Chip label={note.category} size="small" variant="outlined" />
                                </Typography>
                                <Typography variant="caption" display="block">
                                    Tags: {note.tags.split(', ').map((tag, tagIndex) => (
                                        <Chip key={tagIndex} label={tag} size="small" variant="outlined" sx={{ marginRight: 0.5 }} />
                                    ))}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Grid>
    );
};

export default ReadNotesPage;