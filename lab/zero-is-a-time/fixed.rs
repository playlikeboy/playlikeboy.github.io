struct Stop {
    scheduled: Option<u32>,
}

fn predict(s: &Stop, delay: u32) -> Option<u32> {
    s.scheduled.map(|t| t + delay)
}

fn main() {
    println!("{:?}", predict(&Stop { scheduled: None }, 180));
}

#[test]
fn an_untimed_stop_has_no_prediction() {
    assert_eq!(predict(&Stop { scheduled: None }, 180), None);
}

#[test]
fn midnight_is_a_time() {
    assert_eq!(predict(&Stop { scheduled: Some(0) }, 180), Some(180));
}
