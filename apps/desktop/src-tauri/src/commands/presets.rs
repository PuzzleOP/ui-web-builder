use dirs::home_dir;
use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::time::SystemTime;

const PRESET_DIR_SUFFIX: &str = ".ai-web-builder/presets";
const PRESET_EXTENSION: &str = "json";

fn preset_dir() -> Result<PathBuf, String> {
    let home = home_dir().ok_or_else(|| "Unable to resolve home directory".to_string())?;
    Ok(home.join(PRESET_DIR_SUFFIX))
}

fn ensure_preset_dir() -> Result<PathBuf, String> {
    let path = preset_dir()?;
    if !path.exists() {
        fs::create_dir_all(&path).map_err(|err| format!("Failed to create preset directory: {err}"))?;
    }
    Ok(path)
}

#[derive(Debug, Serialize, Deserialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct PresetSummary {
    pub id: String,
    pub name: Option<String>,
    pub description: Option<String>,
    pub path: String,
    pub created_at: Option<String>,
    pub updated_at: Option<String>,
}

#[tauri::command]
pub fn list_presets() -> Result<Vec<PresetSummary>, String> {
    let dir = ensure_preset_dir()?;
    let mut items = Vec::new();

    if let Ok(entries) = fs::read_dir(&dir) {
        for entry in entries.flatten() {
            let path = entry.path();
            if path.is_file() && path.extension().and_then(|ext| ext.to_str()) == Some(PRESET_EXTENSION) {
                if let Ok(summary) = summarize_preset(&path) {
                    items.push(summary);
                }
            }
        }
    }

    items.sort_by(|a, b| a.id.cmp(&b.id));
    Ok(items)
}

fn summarize_preset(path: &Path) -> Result<PresetSummary, String> {
    let content = fs::read_to_string(path)
        .map_err(|err| format!("Failed to read preset {}: {err}", path.display()))?;
    let value: Value = serde_json::from_str(&content)
        .map_err(|err| format!("Failed to parse preset {}: {err}", path.display()))?;

    let name = value
        .get("name")
        .and_then(|v| v.as_str())
        .map(|s| s.to_string());

    let description = value
        .get("description")
        .and_then(|v| v.as_str())
        .map(|s| s.to_string());

    let id = path
        .file_stem()
        .and_then(|os| os.to_str())
        .unwrap_or_default()
        .to_string();

    let metadata = fs::metadata(path)
        .map_err(|err| format!("Failed to read metadata {}: {err}", path.display()))?;

    let created_at = metadata.created().ok().and_then(system_time_to_rfc3339);
    let updated_at = metadata.modified().ok().and_then(system_time_to_rfc3339);

    Ok(PresetSummary {
        id,
        name,
        description,
        path: path.to_string_lossy().to_string(),
        created_at,
        updated_at,
    })
}

#[tauri::command]
pub fn load_preset(id: String) -> Result<Value, String> {
    let dir = ensure_preset_dir()?;
    let path = dir.join(format!("{id}.{PRESET_EXTENSION}"));

    let content = fs::read_to_string(&path)
        .map_err(|err| format!("Failed to read preset {}: {err}", path.display()))?;

    serde_json::from_str(&content)
        .map_err(|err| format!("Failed to parse preset {}: {err}", path.display()))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SavePresetPayload {
    pub id: String,
    pub data: Value,
}

#[tauri::command]
pub fn save_preset(payload: SavePresetPayload) -> Result<PresetSummary, String> {
    let dir = ensure_preset_dir()?;
    let path = dir.join(format!("{}.{}", payload.id, PRESET_EXTENSION));

    let content = serde_json::to_vec_pretty(&payload.data)
        .map_err(|err| format!("Failed to serialize preset: {err}"))?;

    let mut file = fs::File::create(&path)
        .map_err(|err| format!("Failed to write preset {}: {err}", path.display()))?;
    file.write_all(&content)
        .map_err(|err| format!("Failed to write preset {}: {err}", path.display()))?;

    summarize_preset(&path)
}

fn system_time_to_rfc3339(time: SystemTime) -> Option<String> {
    Some(DateTime::<Utc>::from(time).to_rfc3339())
}

#[tauri::command]
pub fn delete_preset(id: String) -> Result<(), String> {
    let dir = ensure_preset_dir()?;
    let path = dir.join(format!("{id}.{PRESET_EXTENSION}"));

    if path.exists() {
        fs::remove_file(&path)
            .map_err(|err| format!("Failed to delete preset {}: {err}", path.display()))?;
    }

    Ok(())
}
