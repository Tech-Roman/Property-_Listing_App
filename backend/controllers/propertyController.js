import Property from '../models/Property.js';

// @desc    Get all properties (Public Feed) with search & filters
// @route   GET /api/properties
// @access  Public
export const getProperties = async (req, res) => {
  try {
    const { city, minPrice, maxPrice, propertyType, search } = req.query;
    let query = {};

    // Filter by city / location
    if (city) {
      query.location = { $regex: city, $options: 'i' };
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Filter by property type
    if (propertyType && propertyType !== 'All' && propertyType !== 'All Properties') {
      query.propertyType = propertyType;
    }

    // Generic search query (searches title, description, location)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    // Only return Active properties in the public feed
    query.status = 'Active';

    const properties = await Property.find(query).populate('user', 'name email avatar').sort({ createdAt: -1 });
    return res.json(properties);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get single property by ID
// @route   GET /api/properties/:id
// @access  Public
export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('user', 'name email phone avatar createdAt');

    if (property) {
      return res.json(property);
    } else {
      return res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Property not found' });
    }
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get authenticated user's properties (Private Feed)
// @route   GET /api/properties/my-listings
// @access  Private
export const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(properties);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Create a property listing
// @route   POST /api/properties
// @access  Private
export const createProperty = async (req, res) => {
  const { title, description, price, location, propertyType, images, beds, baths, area, status } = req.body;

  if (!title || !description || price === undefined || !location || !propertyType || beds === undefined || baths === undefined || area === undefined) {
    return res.status(400).json({ message: 'Please provide all required fields' });
  }

  try {
    const property = await Property.create({
      user: req.user._id,
      title,
      description,
      price: Number(price),
      location,
      propertyType,
      images: images || [],
      beds: Number(beds),
      baths: Number(baths),
      area: Number(area),
      status: status || 'Active'
    });

    return res.status(201).json(property);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// @desc    Update a property listing
// @route   PUT /api/properties/:id
// @access  Private
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Verify object ownership: Check if user is the author
    if (property.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You are not authorized to modify this listing' });
    }

    // Update fields
    property.title = req.body.title || property.title;
    property.description = req.body.description || property.description;
    property.price = req.body.price !== undefined ? Number(req.body.price) : property.price;
    property.location = req.body.location || property.location;
    property.propertyType = req.body.propertyType || property.propertyType;
    property.images = req.body.images || property.images;
    property.beds = req.body.beds !== undefined ? Number(req.body.beds) : property.beds;
    property.baths = req.body.baths !== undefined ? Number(req.body.baths) : property.baths;
    property.area = req.body.area !== undefined ? Number(req.body.area) : property.area;
    property.status = req.body.status || property.status;

    const updatedProperty = await property.save();
    return res.json(updatedProperty);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a property listing
// @route   DELETE /api/properties/:id
// @access  Private
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Verify object ownership: Check if user is the author
    if (property.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You are not authorized to delete this listing' });
    }

    await property.deleteOne();
    return res.json({ message: 'Property removed successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
