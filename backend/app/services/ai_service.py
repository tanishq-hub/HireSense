import google.generativeai as genai
import os

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-pro')

async def analyze_resume_with_ai(resume_text: str, prompt_type: str, extra_data: str = ""):
    # Define your prompts here
    prompts = {
        "ATS": "Analyze this resume for ATS friendliness, highlight missing keywords and formatting issues: ",
        "JD": f"Compare the following resume text with this Job Description: {extra_data}. Identify skill gaps: ",
        "INTERVIEW": "Based on this resume, generate 5 challenging interview questions: "
    }
    
    full_prompt = f"{prompts.get(prompt_type)} {resume_text}"
    response = model.generate_content(full_prompt)
    return response.text