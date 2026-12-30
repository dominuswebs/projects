import { getParam, hasParam } from "./urlParams.js"
import { getConstant } from "./constants.js"

// ensure that the tags are passed via url parameter properly
function validateTags(tags) {
  try {
    if (typeof tags === 'string') {
      // Check if the string already has brackets
      if (tags.startsWith('[') && tags.endsWith(']')) {
        // Return directly in original format for backward compatibility
        return tags;
      } else {
        // Split by commas and process
        const tagsList = tags.split(',');
        
        // Filter out empty strings and trim each tag
        const processedTags = tagsList
          .filter(tag => tag.trim() !== '')
          .map(tag => tag.trim().toLowerCase());
        
        // Return bracketed format for consistency
        return '[' + processedTags.join(',') + ']';
      }
    }
    
    // If somehow we received an array
    if (Array.isArray(tags)) {
      const processedTags = tags.map(tag => tag.toLowerCase());
      return '[' + processedTags.join(',') + ']';
    }
    
    // Fallback
    console.warn("Tags parameter could not be processed, returning empty brackets");
    return '[]';
  } catch (error) {
    console.error("Error processing the tags url parameter:", error)
    return '[]';
  }
}

function getScreenConfiguration() {
  if (!hasParam("store")) {
    config.store = getConstant("defaultStore")
  } else {
    config.store = getParam("store")
  }

  if (!hasParam("tier")) {
    config.tier = getConstant("defaultTier")
  } else {
    config.tier = getParam("tier")
  }

  if (!hasParam("tags")) {
    config.tags = getConstant("defaultTags")
  } else {
    config.tags = validateTags(getParam("tags"))
  }

  return config
}

export { getScreenConfiguration }
