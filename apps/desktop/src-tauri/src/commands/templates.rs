use serde::{Deserialize, Serialize};
use std::collections::HashSet;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateMeta {
    pub id: String,
    pub name: String,
    pub version: String,
    pub description: Option<String>,
    pub author: Option<TemplateAuthor>,
    pub license: Option<String>,
    pub tags: Vec<String>,
    pub defaults: TemplateDefaults,
    pub build: TemplateBuild,
    pub content: TemplateContent,
    pub assets: TemplateAssets,
    #[serde(default)]
    pub dependencies: Option<TemplateDependencies>,
    #[serde(default)]
    pub preview: Option<TemplatePreview>,
    #[serde(default)]
    pub instructions: Option<TemplateInstructions>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateAuthor {
    pub name: String,
    pub url: Option<String>,
    pub contact: Option<String>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateDefaults {
    pub colors: Option<TemplateColors>,
    pub design: Option<TemplateDesignDefaults>,
    #[serde(default)]
    pub animations: Vec<String>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateColors {
    pub primary: Option<String>,
    pub secondary: Option<String>,
    pub accent: Option<String>,
    pub neutral: Option<String>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateDesignDefaults {
    pub complexity: Option<f64>,
    pub effects_density: Option<f64>,
    pub staticness: Option<f64>,
    pub modernity: Option<f64>,
    pub minimalism: Option<f64>,
    pub typography_scale: Option<f64>,
    pub radius_scale: Option<f64>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateBuild {
    #[serde(default = "default_manager")]
    pub manager: String,
    pub dev: String,
    pub build: String,
    #[serde(default)]
    pub export: Option<String>,
    #[serde(default)]
    pub preview: Option<String>,
}

fn default_manager() -> String {
    "pnpm".to_string()
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateContent {
    pub schema: String,
    pub mappings: Vec<TemplateContentMapping>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateContentMapping {
    pub source: String,
    pub description: String,
    #[serde(default)]
    pub required: bool,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateAssets {
    pub logo: TemplateLogo,
    pub images: TemplateImages,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateLogo {
    pub path: String,
    #[serde(default = "default_logo_formats")]
    pub preferred_formats: Vec<String>,
}

fn default_logo_formats() -> Vec<String> {
    vec!["svg".to_string(), "png".to_string()]
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateImages {
    pub path: String,
    pub max: u8,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateDependencies {
    pub node: Option<String>,
    pub pnpm: Option<String>,
    pub bun: Option<String>,
    #[serde(default)]
    pub extras: Vec<TemplateExtraDependency>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateExtraDependency {
    pub name: String,
    pub version: Option<String>,
    pub reason: Option<String>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplatePreview {
    pub port: Option<u16>,
    pub public_dir: Option<String>,
    pub entry: Option<String>,
}

#[derive(Debug, Deserialize, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateInstructions {
    #[serde(default)]
    pub pre_setup: Vec<String>,
    #[serde(default)]
    pub post_install: Vec<String>,
    pub notes: Option<String>,
}

#[derive(Debug, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TemplateSummary {
    pub id: Option<String>,
    pub name: Option<String>,
    pub version: Option<String>,
    pub tags: Vec<String>,
    pub path: String,
    pub meta_path: String,
    pub is_valid: bool,
    pub errors: Vec<String>,
    pub metadata: Option<TemplateMeta>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TemplateSearchOptions {
    pub paths: Option<Vec<String>>,
    #[serde(default = "default_include_samples")]
    pub include_samples: bool,
}

fn default_include_samples() -> bool {
    true
}

pub fn list_templates_internal(
    options: Option<TemplateSearchOptions>,
) -> Result<Vec<TemplateSummary>, String> {
    let mut search_dirs: Vec<PathBuf> = Vec::new();

    if let Some(opts) = options.clone() {
        if let Some(paths) = opts.paths {
            for path in paths {
                let path_buf = PathBuf::from(path);
                if path_buf.exists() {
                    search_dirs.push(path_buf);
                }
            }
        }
    }

    if search_dirs.is_empty() {
        if let Ok(cwd) = std::env::current_dir() {
            search_dirs.push(cwd.join("templates"));
            if options.as_ref().map(|o| o.include_samples).unwrap_or(true) {
                search_dirs.push(cwd.join("templates/samples"));
            }
        }
    }

    let mut seen = HashSet::new();
    let mut templates: Vec<TemplateSummary> = Vec::new();

    for dir in search_dirs {
        if !dir.exists() || !dir.is_dir() {
            continue;
        }

        if let Ok(entries) = fs::read_dir(&dir) {
            for entry in entries.flatten() {
                let path = entry.path();

                if path.is_dir() {
                    templates.extend(load_from_directory(&path));
                } else if is_meta_file(&path) {
                    templates.push(load_template_metadata(&path));
                }
            }
        }
    }

    // Deduplicate by meta_path (first occurrence wins)
    let mut deduped: Vec<TemplateSummary> = Vec::new();

    for template in templates {
        if seen.insert(template.meta_path.clone()) {
            deduped.push(template);
        }
    }

    Ok(deduped)
}

#[tauri::command]
pub fn list_templates(
    options: Option<TemplateSearchOptions>,
) -> Result<Vec<TemplateSummary>, String> {
    list_templates_internal(options)
}

fn load_from_directory(dir: &Path) -> Vec<TemplateSummary> {
    let mut results = Vec::new();

    if let Ok(entries) = fs::read_dir(dir) {
        for entry in entries.flatten() {
            let path = entry.path();
            if is_meta_file(&path) {
                results.push(load_template_metadata(&path));
            }
        }
    }

    results
}

fn is_meta_file(path: &Path) -> bool {
    path.is_file()
        && path
            .extension()
            .and_then(|ext| ext.to_str())
            .map(|ext| ext.eq_ignore_ascii_case("json"))
            .unwrap_or(false)
        && path
            .file_name()
            .and_then(|name| name.to_str())
            .map(|name| name.ends_with(".meta.json"))
            .unwrap_or(false)
}

fn load_template_metadata(path: &Path) -> TemplateSummary {
    let meta_path = path.to_string_lossy().to_string();
    let template_dir = path.parent().map(Path::to_path_buf).unwrap_or_default();

    let file_content = match fs::read_to_string(path) {
        Ok(content) => content,
        Err(error) => {
            return TemplateSummary {
                id: None,
                name: None,
                version: None,
                tags: Vec::new(),
                path: template_dir.to_string_lossy().to_string(),
                meta_path,
                is_valid: false,
                errors: vec![format!("Failed to read metadata: {error}")],
                metadata: None,
            };
        }
    };

    match serde_json::from_str::<TemplateMeta>(&file_content) {
        Ok(meta) => TemplateSummary {
            id: Some(meta.id.clone()),
            name: Some(meta.name.clone()),
            version: Some(meta.version.clone()),
            tags: meta.tags.clone(),
            path: template_dir.to_string_lossy().to_string(),
            meta_path,
            is_valid: true,
            errors: Vec::new(),
            metadata: Some(meta),
        },
        Err(error) => TemplateSummary {
            id: None,
            name: None,
            version: None,
            tags: Vec::new(),
            path: template_dir.to_string_lossy().to_string(),
            meta_path,
            is_valid: false,
            errors: vec![format!("Failed to parse metadata: {error}")],
            metadata: None,
        },
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct EnsureTemplatePayload {
    pub template_id: String,
    pub paths: Option<Vec<String>>,
    pub include_samples: Option<bool>,
}

#[derive(Debug, Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct EnsureTemplateResult {
    pub template: TemplateSummary,
}

#[tauri::command]
pub fn ensure_template(payload: EnsureTemplatePayload) -> Result<EnsureTemplateResult, String> {
    let options = Some(TemplateSearchOptions {
        paths: payload.paths.clone(),
        include_samples: payload.include_samples.unwrap_or(true),
    });

    let templates = list_templates_internal(options)?;
    let template = templates
        .into_iter()
        .find(|item| item.id.as_deref() == Some(payload.template_id.as_str()))
        .ok_or_else(|| format!("Template {} not found", payload.template_id))?;

    Ok(EnsureTemplateResult { template })
}

