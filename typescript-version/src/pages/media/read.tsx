import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Grid, Chip, Select, MenuItem, FormControl, InputLabel, Box } from '@mui/material';


const ReadMediaPage = () => {
    const [mediaItems, setMediaItems] = useState([]);
    const [filteredMedia, setFilteredMedia] = useState([]);
    const [filterType, setFilterType] = useState('');
    const [filterStatus, setFilterStatus] = useState('');

    useEffect(() => {
        const fetchAndSetMedia = async () => {
            try {
                const response = await fetch('/api/media');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const fetchedMedia = await response.json();
                setMediaItems(fetchedMedia);
                setFilteredMedia(fetchedMedia);
            } catch (error) {
                console.error('Failed to fetch media:', error);
            }
        };
        fetchAndSetMedia();
    }, []);

    useEffect(() => {
        const applyFilters = () => {
            let tempFiltered = mediaItems;
            if (filterType) {
                tempFiltered = tempFiltered.filter(item => item.type === filterType);
            }
            if (filterStatus) {
                tempFiltered = tempFiltered.filter(item => item.status === filterStatus);
            }
            setFilteredMedia(tempFiltered);
        };

        applyFilters();
    }, [filterType, filterStatus, mediaItems]);

    const getTypeColor = (type) => {
        switch (type) {
            case 'Book': return 'primary';
            case 'Movie': return 'secondary';
            case 'Video': return 'success';
            case 'Podcast': return 'error';
            case 'Article': return 'warning';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ flexGrow: 1, p: 3 }}>
            <Grid container spacing={2} sx={{ marginBottom: 2 }}>
                <Grid item xs={6}>
                    <FormControl fullWidth>
                        <InputLabel>Type</InputLabel>
                        <Select value={filterType} label="Type" onChange={(e) => setFilterType(e.target.value)}>
                            <MenuItem value="">All</MenuItem>
                            <MenuItem value="Book">Book</MenuItem>
                            <MenuItem value="Movie">Movie</MenuItem>
                            <MenuItem value="Video">Video</MenuItem>
                            <MenuItem value="Podcast">Podcast</MenuItem>
                            <MenuItem value="Article">Article</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={6}>
                    <FormControl fullWidth>
                        <InputLabel>Status</InputLabel>
                        <Select value={filterStatus} label="Status" onChange={(e) => setFilterStatus(e.target.value)}>
                            <MenuItem value="">All</MenuItem>
                            <MenuItem value="Planned">Planned</MenuItem>
                            <MenuItem value="In Progress">In Progress</MenuItem>
                            <MenuItem value="Completed">Completed</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                {filteredMedia.map((item, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h5" component="div">{item.title}</Typography>
                                <Chip label={item.type} color={getTypeColor(item.type)} size="small" sx={{ marginRight: 1 }} />
                                <Chip label={item.status} variant="outlined" size="small" />
                                {/* Conditionally render rating */}
                                {(item.status === "In Progress" || item.status === "Completed") && item.rating && (
                                    <Typography variant="body2" sx={{ marginTop: 2 }}>
                                        Rating: {item.rating} / 10
                                    </Typography>
                                )}
                                <Typography variant="body2" sx={{ marginTop: 2 }}>{item.description}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default ReadMediaPage;
