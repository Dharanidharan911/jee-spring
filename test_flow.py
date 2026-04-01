import requests
import json
import sys

BASE_URL = "http://localhost:8080/api"

def test_full_flow():
    print("=== JEE Main EMS Flow Test ===")
    
    # 1. Login
    print("\n[1] Logging in as rahul@gmail.com...")
    login_payload = {"email": "rahul@gmail.com", "password": "Test@1234"}
    try:
        res = requests.post(f"{BASE_URL}/auth/login", json=login_payload)
        res.raise_for_status()
        auth_data = res.json()
        token = auth_data['token']
        print(f"✅ Login successful. Token obtained.")
    except Exception as e:
        print(f"❌ Login failed: {e}")
        return

    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

    # 2. Get Registrations
    print("\n[2] Fetching candidate registrations...")
    try:
        res = requests.get(f"{BASE_URL}/registrations/my", headers=headers)
        res.raise_for_status()
        regs = res.json()
        reg_id = regs[0]['regId']
        print(f"✅ Found registration: {reg_id}")
    except Exception as e:
        print(f"❌ Failed to fetch registrations: {e}")
        return

    # 3. Fetch Questions (CBT)
    print(f"\n[3] Fetching questions for {reg_id}...")
    try:
        res = requests.get(f"{BASE_URL}/cbt/{reg_id}/questions", headers=headers)
        res.raise_for_status()
        exam_data = res.json()['data']
        questions = exam_data['questions']
        print(f"✅ Received {len(questions)} questions.")
    except Exception as e:
        print(f"❌ Failed to fetch questions: {e}")
        return

    # 4. Submit Answers
    print("\n[4] Submitting answers...")
    answers = [
        {"questionId": "Q101", "selectedOption": "B", "isAttempted": True}, # Correct
        {"questionId": "Q102", "selectedOption": "A", "isAttempted": True}, # Wrong (Correct is B)
        {"questionId": "Q103", "numericalAnswer": 10.0, "isAttempted": True} # Correct
    ]
    
    for ans in answers:
        try:
            res = requests.put(f"{BASE_URL}/cbt/{reg_id}/response", json=ans, headers=headers)
            res.raise_for_status()
            print(f"   - Saved response for {ans['questionId']}")
        except Exception as e:
            print(f"   - ❌ Failed to save response for {ans['questionId']}: {e}")

    # 5. Submit Exam
    print("\n[5] Submitting exam for evaluation...")
    try:
        res = requests.post(f"{BASE_URL}/cbt/{reg_id}/submit", headers=headers)
        res.raise_for_status()
        print("✅ Exam submitted successfully.")
    except Exception as e:
        print(f"❌ Failed to submit exam: {e}")
        return

    # 6. Verify Results
    print("\n[6] Verifying result calculation...")
    try:
        res = requests.get(f"{BASE_URL}/results/{reg_id}", headers=headers)
        res.raise_for_status()
        result = res.json()['data']
        
        # Expected Marks: 
        # Q101: +4
        # Q102: -1
        # Q103: +4
        # TOTAL: 7
        
        print(f"   - Result ID: {result['resultId']}")
        print(f"   - Physics Marks: {result['physicsMarks']}")
        print(f"   - Chemistry Marks: {result['chemistryMarks']}")
        print(f"   - Maths Marks: {result['mathsMarks']}")
        print(f"   - TOTAL MARKS: {result['totalMarks']}")
        
        if result['totalMarks'] == 7.0:
            print("\n⭐️⭐️⭐️ TEST PASSED: Flow is working perfectly! ⭐️⭐️⭐️")
        else:
            print("\n⚠️ TEST COMPLETED: Marks mismatch. Verify EvaluationService logic.")
            
    except Exception as e:
        print(f"❌ Failed to fetch result scorecard: {e}")

if __name__ == "__main__":
    test_full_flow()
